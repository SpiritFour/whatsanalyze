import {
  accentColor,
  chatColors,
  hexToRgbA,
  othersColor,
} from "~/utils/colors";
import { onlyEmoji } from "emoji-aware";
import moment from "moment";
import { participantMessages } from "~/utils/utils";
import { COMMON_STOPWORDS, normalizeWord } from "~/utils/stopwords";

/**
 * `onlyEmoji` returns `false` (not an array) when parsing fails on unpaired
 * surrogates or unhandled Unicode characters. Normalize to an array.
 */
function safeOnlyEmoji(text) {
  const emojis = typeof text === "string" ? onlyEmoji(text) : [];
  return Array.isArray(emojis) ? emojis : [];
}

/**
 * Words that say nothing about the conversation.
 *
 * Everything here is lowercase and compared lowercase — the list used to hold
 * entries like "<This" and "Missed" that could never match. It is compared
 * against normalised words too, so entries carry no edge punctuation: "call."
 * and "location:" arrive here as "call" and "location".
 */
const IGNORED_WORDS = new Set([
  "",
  "ich",
  "du",
  "wir",
  "aber",
  "audio",
  "bild",
  "image",
  "message",
  "missed",
  "voice",
  "call",
  "location",
  "deleted",
  "omitted",
  "omitted>",
  "ausgeschlossen>",
  "weggelassen",
  "edited>",
  "_",
  "_weggelassen>",
  "_ommited>",
  "_omesso>",
  "_omitted",
  "_weggelassen",
  "_attached",
]);

/**
 * WhatsApp's own markers rather than something someone typed: every export
 * language writes them inside angle brackets ("<Anhang:", "<attached:",
 * "<Medien ausgeschlossen>"), so the bracket is the rule and the list above
 * only has to cover the words that leak out of them.
 *
 * Anything a single character long is dropped too — but an emoji is never a
 * single character here: the emoji cloud is built from this same list, and
 * dropping a lone "❤" emptied it. This is what leaves the emoticons out:
 * normalising strips the punctuation off ";)" and ":P" entirely, leaving ""
 * and "p", neither of which is a word.
 */
function isLoneCharacter(word) {
  // Code points, not UTF-16 units, so an emoji counts as one character.
  return (
    Array.from(word).length <= 1 && !/\p{Extended_Pictographic}/u.test(word)
  );
}

/** A link someone pasted says nothing about how they talk. */
export function isLink(word) {
  return /^(?:https?:\/\/|www\.)/i.test(word) || word.includes("://");
}

export function isNoiseWord(word) {
  const lower = String(word).toLowerCase();
  return (
    lower.startsWith("<") ||
    isLink(lower) ||
    isLoneCharacter(lower) ||
    IGNORED_WORDS.has(lower) ||
    // The same list the word counter tool filters by, so the two pages agree
    // about which words are worth showing.
    COMMON_STOPWORDS.has(lower)
  );
}

export class Chat {
  static removeSystemMessages(chatObject) {
    // Notices like "this chat is encrypted" are relabelled to the "System" author while
    // parsing (see utils/systemMessages.js), so filtering on the author is enough — we no
    // longer blind-drop the first message, which used to cost a real one on Android exports.
    // participantMessages is that filter, shared with the tool pages so no two pages can
    // disagree about how many messages a chat holds.
    return participantMessages(chatObject);
  }

  static groupBy(chatObject, key) {
    // No prototype: a contact saved as "constructor" is a name like any other.
    return chatObject.reduce(function (rv, x) {
      (rv[x[key]] = rv[x[key]] || []).push(x);
      return rv;
    }, Object.create(null));
  }

  static getTotalNumberOfWords(chatObject) {
    return chatObject.reduce(
      (n, { message }) => n + message.split(" ").length,
      0,
    );
  }

  // Find hapax legomenons, a word or an expression that occurs only once within the context.
  static uniqueWords(chat_distribution) {
    function singleOccurrence(value) {
      return value[1] === 1;
    }
    return chat_distribution.filter(singleOccurrence);
  }

  static match_emojys(chat_distribution, terminationCondition = 3) {
    let mostUsedEmojis = new Set();
    const regexpEmojiPresentation = /\p{Emoji_Presentation}/gu;
    for (let entry of chat_distribution) {
      if (mostUsedEmojis.size === terminationCondition) {
        return mostUsedEmojis;
      }
      let emojis = safeOnlyEmoji(entry[0]);
      if (emojis.length !== 0 && emojis[0].match(regexpEmojiPresentation)) {
        mostUsedEmojis.add(emojis[0]);
      }
    }
    return mostUsedEmojis;
  }

  static get_longest_message(chat_object) {
    let max_value = 0;
    chat_object.forEach((chat_line) => {
      const cur_length = chat_line.message.split(" ").length;
      if (max_value < cur_length) {
        max_value = cur_length;
      }
    });
    return max_value;
  }

  // creates a sorted FreqArray for the chat corpus [{word: 10},{hi:9},...]
  static createSortedFreqDict(chatObject) {
    let message_string = chatObject.reduce(
      (n, { message }) => n + " " + message,
      " ",
    );
    message_string = message_string.replace(/\u200E/gi, "");
    let message_array = message_string
      .replace(/\n/g, " ")
      .split(" ")
      // "Yes," "yes" and "Yes" are one word said three times. Counting them
      // separately split their frequency three ways and stopped any of them
      // from ever matching the stopword list.
      .map(normalizeWord);
    // No prototype: "constructor" is a word people type (Formula 1, code), and
    // on a plain object it starts out as a function instead of 0.
    let distribution = Object.create(null);
    message_array.map(function (item) {
      distribution[item] = (distribution[item] || 0) + 1;
    });
    let sorted_distribution = Object.entries(distribution).sort(
      (a, b) => b[1] - a[1],
    );
    return sorted_distribution;
  }

  static toDayDates(chatObject) {
    return chatObject.map((message) => message.date.setHours(0, 0, 0, 0));
  }

  static getMessagesPerPerson(chatObject) {
    return this.groupBy(chatObject, "author");
  }

  static hourlyDataFromChat(messages) {
    let hours = new Array(24).fill(0);
    messages.map((message) => {
      hours[message.date.getHours()] += 1;
    });
    return hours;
  }

  static dailyDataFromChat(messages) {
    let hours = new Array(7).fill(0);
    messages.map((message) => {
      hours[message.date.getDay()] += 1;
    });
    return hours;
  }

  static weeklyDataFromChat(messages) {
    let hours = new Array(12).fill(0);
    messages.map((message) => {
      hours[message.date.getMonth()] += 1;
    });
    return hours;
  }

  // please help with maxWordsEmojiCloud
  constructor(
    chatObject = [],
    // Eight people, eight colours: past that everyone lands in "Others"
    // rather than sharing a colour with someone else.
    groupAfter = 8,
    maxWordsWordCloud = 150,
    maxWordsEmojiCloud = 150,
  ) {
    // this one is the complete input
    this.chatObject = chatObject;

    // for groupmessages we probably want to group after some time
    this._groupAfter = groupAfter;
    // max number of words shown in word cloud
    this._maxWordsWordCloud = maxWordsWordCloud;
    // max number of words shown in emoji cloud
    this._maxWordsEmojiCloud = maxWordsEmojiCloud;
    // here we remove messages (i.e. system messages)
    this.filterdChatObject = Chat.removeSystemMessages(this.chatObject);
    //number of persons in chat
    const messagesTemp = Object.entries(
      Chat.getMessagesPerPerson(this.filterdChatObject),
    );
    this.numPersonsInChat = messagesTemp.length;
    // All persons, in the order they first wrote.
    this.personColorMap = Object.create(null);
    messagesTemp.forEach((item, idx) => {
      this.personColorMap[item[0]] = chatColors[idx % chatColors.length];
    });
    if (messagesTemp.length > chatColors.length) {
      // More people than colours: whoever writes most gets a colour first, so
      // the people the charts name don't share one. In a chat of nine they
      // name the ninth too, who takes the neutral colour. With ten or more
      // that one belongs to "Others", so colours repeat past the eighth, who
      // is named only when the reader turns the grouping up.
      const palette =
        messagesTemp.length === chatColors.length + 1
          ? [...chatColors, othersColor]
          : chatColors;
      [...messagesTemp]
        .sort((a, b) => b[1].length - a[1].length)
        .forEach(([name], rank) => {
          this.personColorMap[name] = palette[rank % palette.length];
        });
    }

    // frequencies for all words in chat (excluding system)
    this._sortedFreqList = null;
    // here we have the messages per person, also adding colors to them
    this._messagesPerPerson = null;

    // all dates of messages
    this._dates = null;

    this.__reload();
  }

  __reload() {
    this._lineGraphData = Promise.resolve(this._getLineGraphData());
    this._funfacts = Promise.resolve(this._getFunFacts());
    this._allWords = Promise.resolve(this._getAllWords());
    this._hourlyData = Promise.resolve(this._getHourlyData());
    this._dailyData = Promise.resolve(this._getDailyData());
    this._weeklyData = Promise.resolve(this._getWeeklyData());
    this._shareOfSpeech = Promise.resolve(this._getShareOfSpeech());
  }

  get sortedFreqDict() {
    if (this._sortedFreqList) return this._sortedFreqList;
    // Words people typed, not WhatsApp's own notices.
    this._sortedFreqList = Chat.createSortedFreqDict(this.filterdChatObject);
    return this._sortedFreqList;
  }

  get groupAfter() {
    return this._groupAfter;
  }

  get messagesPerPerson() {
    if (this._messagesPerPerson) return this._messagesPerPerson;
    this._messagesPerPerson = this._getMessagesPerPerson();
    return this._messagesPerPerson;
  }

  set groupAfter(groupAfter) {
    this._groupAfter = groupAfter;
    this._messagesPerPerson = null;

    this._lineGraphData = Promise.resolve(this._getLineGraphData());
    this._funfacts = Promise.resolve(this._getFunFacts());
    // this._allWords = Promise.resolve(this._getAllWords());
    this._hourlyData = Promise.resolve(this._getHourlyData());
    this._dailyData = Promise.resolve(this._getDailyData());
    this._weeklyData = Promise.resolve(this._getWeeklyData());
    this._shareOfSpeech = Promise.resolve(this._getShareOfSpeech());
  }

  _getMessagesPerPerson() {
    let persons = Object.entries(
      Chat.getMessagesPerPerson(this.filterdChatObject),
    );
    persons = persons.sort((a, b) => b[1].length - a[1].length);

    let enrichedPersons = [];

    let grouped = false;

    persons.forEach((person, idx) => {
      if (idx > this._groupAfter) {
        enrichedPersons[this._groupAfter].messages = enrichedPersons[
          this._groupAfter
        ].messages.concat(person[1]);
        grouped = true;
      } else {
        enrichedPersons.push({
          name: person[0],
          color: this.personColorMap[person[0]],
          messages: person[1].sort((a, b) => a.date - b.date),
        });
      }
    });

    if (grouped) {
      enrichedPersons[this._groupAfter].name = "Others";
      enrichedPersons[this._groupAfter].color = othersColor;
      enrichedPersons[this._groupAfter].messages.sort(
        (a, b) => a.absolute_id - b.absolute_id,
      );
    }
    return enrichedPersons;
  }

  get dates() {
    if (this._dates) return this._dates;
    this._dates = this.filterdChatObject.map((message) => message.date);
    return this._dates;
  }

  _getShareOfSpeech(opacity = 1) {
    return {
      labels: this.messagesPerPerson.map((person) => person.name),
      datasets: [
        {
          label: "Share of Speech",
          backgroundColor: this.messagesPerPerson.map((person) =>
            hexToRgbA(person.color, opacity),
          ),
          borderColor: this.messagesPerPerson.map((person) => person.color),
          data: this.messagesPerPerson.map((person) => person.messages.length),
        },
      ],
    };
  }

  getShareOfSpeech() {
    return this._shareOfSpeech;
  }

  _getFunFacts() {
    let people = this.messagesPerPerson.map((person) => {
      let name = person.name;
      let numberOfWords = Chat.getTotalNumberOfWords(person.messages);
      let longestMessage = Chat.get_longest_message(person.messages);
      let personalFreqDic = Chat.createSortedFreqDict(person.messages);

      let uniqueWords = Chat.uniqueWords(personalFreqDic).length;
      let sortedEmojis = Chat.match_emojys(personalFreqDic, 3);
      let averageMessageLength = numberOfWords / person.messages.length;
      return {
        color: person.color,
        name: name,
        numberOfWords: numberOfWords,
        longestMessage: longestMessage,
        uniqueWords: uniqueWords,
        sortedEmojis: sortedEmojis,
        averageMessageLength: Math.round(averageMessageLength),
      };
    });
    return people;
  }

  getFunFacts() {
    return this._funfacts;
  }

  _getHourlyData(opacity = 1) {
    return {
      labels: [
        "0AM",
        "1AM",
        "2AM",
        "3AM",
        "4AM",
        "5AM",
        "6AM",
        "7AM",
        "8AM",
        "9AM",
        "10AM",
        "11AM",
        "12PM",
        "1PM",
        "2PM",
        "3PM",
        "4PM",
        "5PM",
        "6PM",
        "7PM",
        "8PM",
        "9PM",
        "10PM",
        "11PM",
      ],
      datasets: this.messagesPerPerson.map((person) => {
        return {
          label: person.name,
          backgroundColor: hexToRgbA(person.color, opacity),
          borderColor: person.color,
          data: Chat.hourlyDataFromChat(person.messages),
        };
      }),
    };
  }

  getHourlyData() {
    return this._hourlyData;
  }

  _getDailyData(opacity = 1) {
    return {
      labels: moment.weekdays(),
      datasets: this.messagesPerPerson.map((person) => {
        return {
          label: person.name,
          backgroundColor: hexToRgbA(person.color, opacity),
          borderColor: person.color,
          data: Chat.dailyDataFromChat(person.messages),
        };
      }),
    };
  }

  getDailyData() {
    return this._dailyData;
  }

  _getWeeklyData(opacity = 1) {
    return {
      labels: moment.months(),
      datasets: this.messagesPerPerson.map((person) => {
        return {
          label: person.name,
          backgroundColor: hexToRgbA(person.color, opacity),
          borderColor: person.color,
          data: Chat.weeklyDataFromChat(person.messages),
        };
      }),
    };
  }

  getWeeklyData() {
    return this._weeklyData;
  }

  _getLineGraphData() {
    let getDaysArray = function (s, e) {
      let initDateDict = {};
      // From midnight: counted from the first message's own time, the last day
      // was missing whenever its messages came earlier in the day.
      for (
        let m = moment(s).startOf("day");
        m.isSameOrBefore(e);
        m.add(1, "days")
      ) {
        initDateDict[m.format("YYYY-MM-DD")] = 0;
      }
      return initDateDict;
    };
    function arrayMin(arr) {
      var len = arr.length,
        min = Infinity;
      while (len--) {
        if (arr[len] < min) {
          min = arr[len];
        }
      }
      return min;
    }

    function arrayMax(arr) {
      var len = arr.length,
        max = -Infinity;
      while (len--) {
        if (arr[len] > max) {
          max = arr[len];
        }
      }
      return max;
    }

    const minDate = new Date(arrayMin(this.dates));
    const maxDate = new Date(arrayMax(this.dates));
    let daysDict = getDaysArray(minDate, maxDate);
    this.filterdChatObject.map((message) => {
      daysDict[moment(message.date).format("YYYY-MM-DD")] += 1;
    });
    return {
      labels: Object.keys(daysDict),
      datasets: [
        {
          data: Object.values(daysDict),
          borderWidth: 1,
          lineTension: 0,
          pointRadius: 0,
          pointHitRadius: 2,
          backgroundColor: hexToRgbA(accentColor, 0.2),
          borderColor: accentColor,
        },
      ],
    };
  }

  getLineGraphData() {
    return this._lineGraphData;
  }

  getLineGraphXAxis(maxDate, minDate) {
    var diffDate = new Date(maxDate - minDate);
    var unit;
    if (diffDate.getFullYear() > 1971) unit = "year";
    else if (diffDate.getFullYear() > 1970 && diffDate.getMonth() > 0)
      unit = "month";
    else unit = "day";
    return unit;
  }

  _getAllWords() {
    return this.sortedFreqDict
      .filter((word) => !isNoiseWord(word[0]) && word[1] > 1)
      .map((word) => {
        return { word: word[0], freq: word[1] };
      });
  }

  getAllWords() {
    return this._allWords.then((x) => x.slice(0, this._maxWordsWordCloud));
  }

  getEmojiCloudData() {
    return this._allWords.then((words) => {
      const emojiFrequencies = {};

      words.forEach(({ word, freq }) => {
        safeOnlyEmoji(word).forEach((emoji) => {
          emojiFrequencies[emoji] = (emojiFrequencies[emoji] || 0) + freq;
        });
      });

      return Object.entries(emojiFrequencies)
        .sort((a, b) => b[1] - a[1])
        .slice(0, this._maxWordsEmojiCloud)
        .map(([word, freq]) => ({ word, freq }));
    });
  }
}
