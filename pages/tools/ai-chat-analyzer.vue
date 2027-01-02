<template>
  <div
    ref="root"
    class="landing-page"
    :class="{
      'landing-page--embedded': embedded,
      'landing-page--inline': inline,
    }"
  >
    <!-- In the AI flow over the results (components/ai/AiFlow.vue) the chat
         comes with it: no hero, no upload box -->
    <ChatHero
      v-if="!embedded"
      privacy="ai"
      :breadcrumbs="breadcrumbs"
      :title="
        isWhatsApp
          ? t('toolsAi.heroTitle')
          : t('messengerLanding.aiTitle', { messenger: messenger.name })
      "
      :subtitle="t('toolsAi.heroSubtitle')"
      :note="t('toolsAi.heroNote')"
    >
      <div id="dropzone-slot">
        <ToolDropzone
          ref="dropzone"
          tool-type="ai"
          :messenger="messenger.id"
          @analyzed="onChatLoaded"
          @me="onMe"
          @reset="reset"
        />
      </div>
    </ChatHero>

    <!-- Emma and Leo, whose chat the examples below are about. The voice and
         the words in the picture are English, so only that page has it. -->
    <AiFilm v-if="!embedded && !messages && locale === 'en'" />

    <!-- What a reading looks like, before there is a chat to read -->
    <LandingSection
      v-if="!embedded && !messages"
      id="ai-examples"
      theme="light"
      :title="t('aiExamples.title')"
    >
      <template #text>
        <u>{{ t("aiExamples.where") }}</u
        ><br />
        {{ t("aiExamples.text") }}
      </template>
      <LazyAiExamples
        :hydrate-on-visible="{ rootMargin: '200px' }"
        @own-chat="ownChatFor"
      />
    </LandingSection>

    <!-- In the AI flow, a question picked on the results goes to the cloud
         AI on its own after a countdown, which can be cancelled; then the
         answer. Cancelled, or it couldn't run: the choices below. -->
    <section
      v-if="messages && !insights && autoSending"
      id="ai-send"
      class="ai-send"
      role="status"
    >
      <p class="ai-send__asked">
        <span class="mono-label">{{ t("toolsAi.askedLabel") }}</span>
        {{ shownQuestion }}
      </p>
      <template v-if="autoLeft !== null">
        <AiSendCountdown :left="autoLeft" :seconds="AI_SEND_SECONDS" />
        <button
          type="button"
          class="mode-card__btn mode-card__btn--secondary"
          data-testid="ai-send-cancel"
          @click="cancelAutoSend"
        >
          {{ t("toolsAi.autoSendCancel") }}
        </button>
      </template>
      <template v-else>
        <UiProgress />
        <p>{{ progressText }}</p>
        <p v-if="!sampleRunning" class="ai-progress__eta">
          {{ t("toolsAi.progressKeepOpen") }}
        </p>
      </template>
      <p class="mode-card__fineprint">{{ cloudConsent }}</p>
    </section>

    <!-- Where to run it: the anonymized cloud AI first, the device as the
         alternative, with the trade-offs of both spelled out -->
    <LandingSection
      v-if="messages && !insights && !autoSending"
      id="ai-choose"
      theme="light"
      :eyebrow="t('toolsAi.chooseEyebrow')"
      :title="t('toolsAi.chooseTitle')"
      :text="chooseText"
    >
      <!-- Arriving with a question picked (the analyzer's "Ask AI" chips):
           that question and the button that answers it come first, and
           the rest of "Make it personal" waits behind one toggle -->
      <div class="choose" :class="{ 'choose--asked': askedFirst }">
        <button
          v-if="askedFirst && (!askBlocked || questionFirst.on.value)"
          type="button"
          class="ask-toggle"
          :aria-expanded="askOpen"
          aria-controls="ai-ask"
          @click="askOpen = !askOpen"
        >
          {{ t("toolsAi.askChange") }}
          <AppIcon
            name="mdi-chevron-down"
            size="20"
            class="private-mode__chevron"
            :class="{ 'private-mode__chevron--open': askOpen }"
          />
        </button>
        <!-- Optional: who the reader is and what they want to know -->
        <div
          v-show="
            !askedFirst || askOpen || (askBlocked && !questionFirst.on.value)
          "
          id="ai-ask"
          class="ask"
        >
          <h3 class="ask__title">{{ t("toolsAi.askTitle") }}</h3>
          <div v-if="people.length > 1" class="ask__group">
            <p class="ask__label">{{ t("toolsAi.askMeLabel") }}</p>
            <div class="ask__chips">
              <button
                v-for="person in people"
                :key="person"
                type="button"
                class="chip"
                :class="{ 'chip--on': me === person }"
                @click="me = me === person ? null : person"
              >
                {{ person }}
              </button>
            </div>
          </div>
          <div class="ask__group">
            <p class="ask__label">{{ t("toolsAi.askLabel") }}</p>
            <div class="ask__chips">
              <button
                v-for="preset in presets"
                :key="preset.id"
                type="button"
                class="chip"
                :class="{ 'chip--on': question === preset.id }"
                @click="pickQuestion(preset.id)"
              >
                {{ preset.label }}
                <ProBadge v-if="isProQuestion(preset.id)" />
              </button>
            </div>
            <textarea
              v-if="question === 'custom'"
              ref="ownQuestion"
              v-model="customQuestion"
              class="ask__input"
              rows="2"
              :maxlength="MAX_QUESTION_CHARS"
              :placeholder="t('toolsAi.askCustomPlaceholder')"
            />
            <!-- Why it doesn't say "you": so it can go to the other person -->
            <p v-if="aboutBothOf && !isSample" class="ask__note">
              {{ t("toolsAi.askAboutBoth", { name: aboutBothOf }) }}
            </p>
            <p v-if="sampleNeedsOwnChat" class="ask__hint">
              {{
                t(
                  question === "custom"
                    ? "toolsAi.sampleCustom"
                    : "toolsAi.sampleSeasonal",
                )
              }}
            </p>
          </div>
          <!-- What the chat doesn't show. Not for the sample: its readings
             were made in advance, without any. A phone keyboard's
             dictation covers saying it rather than typing it. -->
          <div v-if="!isSample" class="ask__group">
            <label class="ask__label" for="ai-background">
              {{ t("toolsAi.askBackgroundLabel") }}
            </label>
            <textarea
              id="ai-background"
              v-model="background"
              class="ask__input"
              rows="2"
              :maxlength="MAX_BACKGROUND_CHARS"
              :placeholder="t('toolsAi.askBackgroundPlaceholder')"
              aria-describedby="ai-background-note"
            />
            <p id="ai-background-note" class="ask__note">
              {{ t("toolsAi.askBackgroundNote") }}
            </p>
          </div>
        </div>

        <div class="mode-grid">
          <template v-for="mode in modes" :key="mode.id">
            <!-- On-device is an opt-in: one line under the cloud card until
             it is picked, running, or has something to say -->
            <button
              v-if="mode.id === 'local'"
              type="button"
              class="private-mode__toggle"
              :aria-expanded="privateShown"
              aria-controls="ai-private-mode"
              @click="togglePrivate"
            >
              <AppIcon name="mdi-cellphone-lock" size="22" color="#21a68d" />
              <span class="private-mode__label">
                <strong>{{ t("toolsAi.privateTitle") }}</strong>
                <span>{{ privateSummary }}</span>
              </span>
              <AppIcon
                name="mdi-chevron-down"
                size="22"
                class="private-mode__chevron"
                :class="{ 'private-mode__chevron--open': privateShown }"
              />
            </button>
            <div
              v-show="mode.id !== 'local' || privateShown"
              :id="mode.id === 'local' ? 'ai-private-mode' : 'ai-cloud'"
              class="mode-card"
              :class="
                mode.id === 'cloud' ? 'mode-card--featured' : 'mode-card--alt'
              "
            >
              <p
                v-if="mode.id === 'cloud' && askedQuestion"
                class="mode-card__asked"
              >
                <span class="mono-label">{{ t("toolsAi.askedLabel") }}</span>
                {{ shownQuestion }}
              </p>
              <div class="mode-card__head">
                <AppIcon :name="mode.icon" size="28" :color="mode.color" />
                <div>
                  <h3 class="mode-card__title">{{ mode.title }}</h3>
                  <span class="mode-card__tag mono-label">{{ mode.tag }}</span>
                </div>
              </div>
              <ul class="mode-card__list">
                <li v-for="pro in mode.pros" :key="pro">
                  <AppIcon
                    name="mdi-check-circle-outline"
                    size="18"
                    color="#21a68d"
                  />
                  {{ pro }}
                </li>
                <li v-for="con in mode.cons" :key="con" class="mode-card__con">
                  <AppIcon
                    name="mdi-minus-circle-outline"
                    size="18"
                    color="#a0aec0"
                  />
                  {{ con }}
                </li>
              </ul>

              <!-- "Question first": what the button waits for, right here -->
              <div
                v-if="questionFirst.on.value && sampleNeedsOwnChat"
                class="ask__group"
                data-testid="ai-needs-own-chat"
              >
                <p class="ask__label">{{ t("questionFirst.needsOwnChat") }}</p>
                <div class="ask__chips">
                  <button type="button" class="chip" @click="chooseOwnChat">
                    {{ t("toolsAi.sampleYoursButton") }}
                  </button>
                </div>
              </div>

              <p v-if="mode.unavailable" class="mode-card__note">
                {{ mode.unavailable }}
              </p>
              <!-- What the grey button waits for, right above it -->
              <div
                v-if="askBlocked && !mode.unavailable"
                class="ask__group"
                data-testid="ai-needs-me"
              >
                <p class="ask__hint">{{ t("toolsAi.askNeedsMe") }}</p>
                <div class="ask__chips">
                  <button
                    v-for="person in people"
                    :key="person"
                    type="button"
                    class="chip"
                    @click="me = person"
                  >
                    {{ person }}
                  </button>
                </div>
              </div>
              <button
                v-if="!mode.unavailable"
                type="button"
                class="mode-card__btn"
                :class="{ 'mode-card__btn--secondary': mode.id === 'local' }"
                :disabled="
                  running !== null ||
                  askBlocked ||
                  (mode.id === 'local' &&
                    (!localModel ||
                      (!!sampleLocalReadings && sampleNeedsOwnChat))) ||
                  (mode.id === 'cloud' &&
                    (sampleReadings
                      ? sampleNeedsOwnChat
                      : allowance?.remaining === 0 || freeBlocked))
                "
                @click="
                  mode.id === 'local'
                    ? startLocal()
                    : proLocked
                      ? unlockPro()
                      : run(mode.id)
                "
              >
                {{ mode.button }}
              </button>
              <AiAskNote
                v-if="mode.id === 'cloud' && !proLocked && !cloudFallback"
                :sample="!!sampleReadings"
                class="mode-card__sample"
              />
              <!-- A Pro-only question: no free preview to run -->
              <p
                v-if="mode.id === 'cloud' && proLocked && !sampleReadings"
                class="mode-card__sample"
                data-testid="ai-pro-only"
              >
                {{ t("toolsAi.proOnlyNote") }}
              </p>
              <!-- The sample's readings were made in advance: free, and the
               visitor's own free preview stays theirs -->
              <p
                v-if="mode.id === 'cloud' && sampleReadings"
                class="mode-card__sample"
              >
                {{ t("toolsAi.sampleNote") }}
              </p>
              <!-- Private mode's readings of the sample were made the same way:
               nothing to download to try it -->
              <p
                v-if="mode.id === 'local' && sampleLocalReadings"
                class="mode-card__sample"
              >
                {{ t("toolsAi.sampleNoteLocal") }}
              </p>
              <!-- Not subscribed: the button above runs the free preview -->
              <NuxtLink
                v-if="
                  mode.id === 'cloud' &&
                  !isSubscriptionValid &&
                  !cloudFallback &&
                  !proLocked
                "
                :to="subscribeLink"
                class="mode-card__link"
                @click="analyticsTools.ctaClick('ai', 'subscribe')"
              >
                {{ t("toolsAi.cloudSubscribe") }}
              </NuxtLink>
              <!-- Right under the button that started it, not off-screen -->
              <div v-if="running === mode.id" class="ai-progress" role="status">
                <!-- On-device: which of its stages this is, so a download
                 doesn't seem to start over when it is being prepared -->
                <ol
                  v-if="mode.id === 'local' && !sampleRunning"
                  class="ai-stages mono-label"
                >
                  <li
                    v-for="stage in localStages"
                    :key="stage.id"
                    class="ai-stages__item"
                    :class="`ai-stages__item--${stage.state}`"
                    :aria-current="stage.state === 'now' ? 'step' : undefined"
                  >
                    <AppIcon
                      v-if="stage.state === 'done'"
                      name="mdi-check"
                      size="14"
                    />
                    {{ stage.label }}
                  </li>
                </ol>
                <UiProgress :value="barValue" />
                <p>{{ progressText }}</p>
                <!-- The sample's reading is already made: nothing to pause -->
                <p v-if="!sampleRunning" class="ai-progress__eta">
                  {{ t("toolsAi.progressKeepOpen") }}
                </p>
                <p v-if="etaText" class="ai-progress__eta mono-label">
                  {{ etaText }}
                </p>
              </div>
              <p
                v-if="
                  errorKey &&
                  errorMode === mode.id &&
                  !(mode.id === 'cloud' && cloudFallback)
                "
                class="ai-error"
                role="alert"
              >
                <AppIcon name="mdi-alert-circle-outline" size="18" />
                {{ t(`toolsAi.error_${errorKey}`) }}
              </p>
              <!-- No cloud run right now: not a dead end, the device can still -->
              <div
                v-if="mode.id === 'cloud' && cloudFallback"
                class="ai-fallback"
                role="alert"
              >
                <p class="ai-fallback__text">
                  <AppIcon
                    name="mdi-information-outline"
                    size="18"
                    color="#b45309"
                  />
                  {{ cloudFallback }}
                </p>
                <p v-if="localModel">{{ t("toolsAi.fallbackLocal") }}</p>
                <div class="ai-fallback__actions">
                  <button
                    v-if="localModel"
                    type="button"
                    class="mode-card__btn"
                    :disabled="running !== null || askBlocked"
                    @click="startLocal"
                  >
                    {{ t("toolsAi.localButton") }}
                  </button>
                  <NuxtLink
                    v-if="!isSubscriptionValid"
                    :to="subscribeLink"
                    class="mode-card__link"
                    @click="analyticsTools.ctaClick('ai', 'subscribe')"
                  >
                    {{ t("toolsAi.cloudSubscribe") }}
                  </NuxtLink>
                </div>
              </div>
              <p v-if="mode.crashed" class="ai-error" role="alert">
                <AppIcon name="mdi-alert-circle-outline" size="18" />
                {{ mode.crashed }}
              </p>
              <!-- On-device failed: the cloud is a click away, not a card away -->
              <div
                v-if="mode.offerCloud && !freeBlocked"
                class="mode-card__fallback"
              >
                <p>{{ t("toolsAi.fallbackSends") }}</p>
                <button
                  type="button"
                  class="mode-card__btn"
                  :disabled="running !== null || askBlocked || cloudSpent"
                  @click="run('cloud', 'fallback')"
                >
                  {{
                    isSubscriptionValid
                      ? t("toolsAi.fallbackCloud")
                      : t("toolsAi.fallbackPreview")
                  }}
                </button>
                <p class="mode-card__fineprint">
                  {{ cloudConsent }}
                </p>
                <!-- Still private, on a phone or tablet: a computer. On a
                 computer it is the button above, "Try again". -->
                <div
                  v-if="onHandheld"
                  class="mode-card__computer"
                  data-testid="ai-on-computer"
                >
                  <p>{{ t("toolsAi.computerText") }}</p>
                  <button
                    type="button"
                    class="mode-card__btn mode-card__btn--secondary"
                    @click="sendToComputer"
                  >
                    {{ t("toolsAi.computerLink") }}
                  </button>
                  <p class="mode-card__fineprint" role="status">
                    {{ linkCopied ? t("shareLinkCopied") : computerUrl }}
                  </p>
                </div>
              </div>
              <!-- Required by the Llama 3.2 licence wherever it is offered -->
              <p
                v-if="mode.id === 'local' && localModel?.id.startsWith('Llama')"
                class="mode-card__fineprint"
              >
                Built with Llama
              </p>
              <!-- Today's allowance, so the limit is no surprise; none left is
               the fallback above -->
              <p
                v-if="
                  mode.id === 'cloud' &&
                  isSubscriptionValid &&
                  allowance?.remaining
                "
                class="mode-card__allowance"
              >
                {{ t("toolsAi.cloudAllowance", allowance) }}
              </p>
              <p v-if="mode.id === 'cloud'" class="mode-card__fineprint">
                {{ cloudConsent }}
              </p>
            </div>
          </template>
        </div>

        <details class="sent-preview">
          <summary>{{ t("toolsAi.previewToggle") }}</summary>
          <p>{{ t("toolsAi.previewText") }}</p>
          <pre>{{ cloudPreview }}</pre>
        </details>
      </div>
    </LandingSection>

    <!-- A model download on a phone that may be on mobile data: ask first -->
    <UiDialog v-model="dataWarning" width="460">
      <div class="data-dialog">
        <AppIcon name="mdi-alert-circle-outline" size="32" color="#ff8f00" />
        <h3>{{ t("toolsAi.dataTitle", { gb: downloadGb }) }}</h3>
        <p>
          {{
            t(
              meteredReason === "cellular"
                ? "toolsAi.dataTextCellular"
                : "toolsAi.dataTextUnknown",
              { gb: downloadGb },
            )
          }}
        </p>
        <div class="data-dialog__actions">
          <button
            type="button"
            class="mode-card__btn"
            @click="dataWarning = false"
          >
            {{ t("toolsAi.dataCancel") }}
          </button>
          <button
            type="button"
            class="data-dialog__continue"
            @click="confirmDownload"
          >
            {{ t("toolsAi.dataContinue") }}
          </button>
          <button
            v-if="!freeBlocked"
            type="button"
            class="data-dialog__continue"
            :disabled="askBlocked || cloudSpent"
            @click="cloudInstead"
          >
            {{ t("toolsAi.dataUseCloud") }}
          </button>
        </div>
        <p class="data-dialog__fineprint">{{ cloudConsent }}</p>
      </div>
    </UiDialog>

    <!-- The answer, the same shape whichever model wrote it -->
    <LandingSection
      v-if="insights"
      id="ai-report"
      theme="light"
      :eyebrow="
        ranOn === 'cloud' ? t('toolsAi.reportCloud') : t('toolsAi.reportLocal')
      "
      :title="t('toolsAi.reportTitle')"
    >
      <div class="report-wrap">
        <!-- The sample's reading: say it was made in advance, and that the
             visitor's own chat is next -->
        <div v-if="sampleShown" class="sample-note">
          <p v-if="ranOn === 'local'">
            {{
              t("toolsAi.sampleReportLocal", {
                model: sampleModelName(sampleShown.model),
                gb: downloadGb,
              })
            }}
          </p>
          <p v-else>{{ t("toolsAi.sampleReport") }}</p>
          <button type="button" class="mode-card__btn" @click="tryOwnChat">
            {{ t("toolsAi.sampleOwnChat") }}
          </button>
        </div>
        <AiReport
          v-if="report"
          :report="shownReport!"
          :live="!!coach"
          :me="me"
          :sample="isSample"
          :arm="locked ? previewArm : null"
          :picture="keptPicture?.image ?? samplePicture"
          :cover="
            locked
              ? 'locked'
              : pictureDrawing
                ? 'drawing'
                : (report.imageCard && isSubscriptionValid) || samplePicture
                  ? 'still'
                  : null
          "
          :shareable="!!keptPicture"
          :failed="pictureFailed"
          :built-on="savedReading?.builtOn"
          @share="shareBlock?.share()"
          @retry="shareBlock?.retry()"
          @quote="coach?.openCitation($event, true)"
          @ask="coach?.prefill($event)"
        >
          <template #coach>
            <!-- Ask your chat: follow-up questions and reply help. After a free
                 preview it runs in the cloud on a few free replies a day. -->
            <AiCoach
              v-if="messages && ranOn && (ranOn === 'cloud' || localModel)"
              ref="coach"
              :key="report?.insights.summary"
              :chat="messages"
              :mode="ranOn"
              :language="language"
              :local-model="localModel"
              :me="me"
              :summary="insights.summary"
              :background="background"
              :known="knownTexts"
              :free="!!locked"
              :sample="sampleShown?.coach ?? null"
              :initial-kind="coachFirst ? 'reply' : 'ask'"
              :preset="reportAsked?.preset"
              :topics="locked?.teasers?.topics ?? insights.topics"
              @allowance="allowance = $event"
              @update:me="me = $event"
              @own-chat="chooseOwnChat"
            />
          </template>
        </AiReport>
        <AiReadingRating
          v-if="
            report && !isSample && (fresh || (savedReading && !ratedBefore))
          "
          :key="report.insights.summary"
          :report="report"
          :reopened="!fresh"
          @rated="keepRating"
        />

        <!-- Share this analysis: right after the reading, where it is read
             to the end. For Pro, with a card drawn as soon as the reading
             is there, which the link shows as its preview. -->
        <AiShareReading
          v-if="report && pictureLooked"
          :key="report.insights.summary"
          ref="shareBlock"
          :report="report"
          :card="
            report.imageCard && isSubscriptionValid ? report.imageCard : null
          "
          :credentials="cloudCredentials"
          :language="language"
          :kept="keptPicture"
          :sending="canSend"
          :send-to="sendTo"
          @created="keepPicture"
          @drawing="pictureDrawing = $event"
          @failed="pictureFailed = $event"
        >
          <!-- A reading about the two of them, not one side: offered to
               send to the other person, who can then get their own -->
          <AiSendReading
            v-if="canSend"
            :report="report"
            :people="people"
            :me="me"
            @to="sendTo = $event"
            @me="onMe"
          />
        </AiShareReading>

        <!-- After the sample: the visitor's own chat, one tap from here -->
        <div v-if="sampleShown" id="sample-yours" class="sample-yours">
          <h3 class="sample-yours__title">
            {{ t("toolsAi.sampleYoursTitle") }}
          </h3>
          <p>{{ t("toolsAi.sampleYoursText") }}</p>
          <button type="button" class="mode-card__btn" @click="chooseOwnChat">
            {{ t("toolsAi.sampleYoursButton") }}
          </button>
          <NuxtLink
            :to="guidePath"
            class="mode-card__link"
            @click="analyticsTools.ctaClick('ai_sample', 'export_guide')"
          >
            {{ t("toolsAi.sampleYoursGuide") }} →
          </NuxtLink>
        </div>
        <!-- After their own: the next one -->
        <div v-else class="sample-yours" data-testid="another-chat">
          <h3 class="sample-yours__title">{{ t("toolsAi.anotherTitle") }}</h3>
          <p>{{ t("toolsAi.anotherText") }}</p>
          <button type="button" class="mode-card__btn" @click="chooseAnother">
            {{ t("toolsAi.anotherButton") }}
          </button>
        </div>

        <!-- A saved chat's earlier readings, with their dates -->
        <LibraryReadings
          v-if="readings.length > 1"
          :readings="readings"
          :current="readingId"
          @select="showReading"
        />

        <div class="report-actions">
          <button
            v-if="ranOn === 'local'"
            type="button"
            class="mode-card__btn"
            @click="
              sampleShown && sampleReadings
                ? compareSample('cloud')
                : (insights = null)
            "
          >
            {{ t("toolsAi.tryCloud") }}
          </button>
          <!-- The sample, read by private mode's model too: side by side
               with the cloud's in a tap, nothing to download -->
          <button
            v-if="ranOn === 'cloud' && sampleShown && sampleLocalReadings"
            type="button"
            class="mode-card__btn"
            @click="compareSample('local')"
          >
            {{ t("toolsAi.compareLocal") }}
          </button>
          <!-- Over the results, they are right behind it -->
          <button
            v-if="embedded"
            type="button"
            class="mode-card__btn"
            @click="
              analyticsTools.ctaClick('ai', 'full_analyzer');
              emit('close');
            "
          >
            {{ t("toolsAi.fullAnalyzer") }}
          </button>
          <LandingButton
            v-else
            :to="localePath({ path: messenger.analyzer, hash: '#results' })"
            @click="analyticsTools.ctaClick('ai', 'full_analyzer')"
          >
            {{ t("toolsAi.fullAnalyzer") }}
          </LandingButton>
        </div>
      </div>
    </LandingSection>

    <template v-if="!embedded">
      <AiHowItWorks />

      <LandingSection
        theme="light"
        :eyebrow="t('toolsAi.stepsEyebrow')"
        :title="t('homeLanding.howToExport', { messenger: messenger.name })"
      >
        <LandingSteps v-if="isWhatsApp" :steps="exportSteps" />
        <MessengerExportSteps v-else :messenger="messenger" />
        <p class="landing-page__guide-link">
          <NuxtLink :to="guidePath">
            {{
              isWhatsApp
                ? t("toolsAi.guideLink")
                : t("messengerLanding.guideLink", { messenger: messenger.name })
            }}
            →
          </NuxtLink>
        </p>
      </LandingSection>

      <LandingSection theme="white" :title="t('toolsAi.faqTitle')">
        <LandingFaq :items="faqItems" />
      </LandingSection>

      <LandingCta
        :title="t('toolsAi.ctaTitle')"
        :cta-text="t('toolsAi.ctaButton')"
        cta-to="#dropzone-slot"
        :note="t('toolsAi.ctaNote')"
        @click="scrollToDropzone"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  shallowRef,
  watch,
} from "vue";
import { SUBSCRIBE_FROM } from "~/composables/useSubscribeLink";
import { chatFingerprint } from "~/utils/chatFingerprint";
import { storeToRefs } from "pinia";
import ChatHero from "~/components/landing/ChatHero.vue";
import ToolDropzone from "~/components/tools/ToolDropzone.vue";
import AiReport from "~/components/ai/AiReport.vue";
import AiReadingRating from "~/components/ai/AiReadingRating.vue";
import AiCoach from "~/components/ai/AiCoach.vue";
import AiSendReading from "~/components/ai/AiSendReading.vue";
import AiShareReading from "~/components/ai/AiShareReading.vue";
import { AI_SEND_SECONDS } from "~/utils/ai/sendCountdown";
import { useAiFlow } from "~/composables/useAiFlow";
import {
  useQuestionFirst,
  type ShownQuestion,
} from "~/composables/useQuestionFirst";
import { askPrivacy, questionTarget } from "~/utils/questionFirst";
import type { AiReport as AiReportData } from "~/utils/ai/report";
import type { KeptPicture } from "~/composables/useLibrary";
import type { ImageCard } from "~/functions/src/ai/shareImagePrompt";
import {
  captionShareImage,
  imageCardFor,
  imageCardFromNamed,
} from "~/utils/ai/shareImage";
import type {
  ChatMessage,
  Messenger,
  SharedChatState,
} from "~/composables/useChatTool";
import {
  getSupportedMessenger,
  messengerGuideLocation,
} from "~/utils/messengers/supported";
import { analyticsTools, type AiSource } from "~/composables/useAnalytics";
import { useSubscriptionStore } from "~/stores/subscription";
import {
  buildDigest,
  countLines,
  knownFacts,
  readerText,
  fullPlaceholders,
  restoreNames,
  tidyInsights,
} from "~/utils/ai/digest";
import { participantMessages } from "~/utils/utils";
import {
  AI_QUESTIONS,
  SEASONAL_QUESTIONS,
  freeFirst,
  isPairQuestion,
  isProQuestion,
  isSeasonalQuestion,
} from "~/utils/ai/questions";
import { useSeasonalQuestions } from "~/composables/useSeasonalQuestions";
import { getTargetYear } from "~/utils/wrapped/dateUtils";
import {
  canSendReading,
  takeSentOpened,
  writeToReader,
} from "~/utils/ai/sendReading";
import {
  SAMPLE_PICTURE_URL,
  SAMPLE_READER,
  SAMPLE_READING_MS,
  loadSampleReadings,
  matchesSample,
  sampleLocalKind,
  sampleModelName,
  sampleReadingKey,
  type SampleReadings,
} from "~/utils/ai/sample";
// WebLLM itself is only fetched inside analyzeLocally, once someone asks.
import {
  analyzeLocally,
  checkLocalModel,
  isModelDownloaded,
  keepModelCached,
  meteredConnection,
  smallerModel,
  stopLocalModel,
  takeCrashedRun,
  reportLocalFailure,
  localTranscriptChars,
  type AiProgress,
  type LocalModel,
  type LocalUnavailable,
} from "~/utils/ai/localModel";
import { onDeviceLanguage, sampleLanguage } from "~/utils/ai/languages";
import {
  momentMessages,
  readingQuotes,
  sentIds,
} from "~/utils/ai/ask/citations";
import {
  factsText,
  namedFacts,
  notableBadges,
  readingFacts,
} from "~/utils/ai/readingFacts";
import { PREVIEW_TEST, assignPreviewArm } from "~/utils/ai/previewTest";
import { currentCheckoutDevice } from "~/utils/checkoutDevice";
import { peopleOf, useWhoAreYou } from "~/composables/useWhoAreYou";
import { localErrorKey } from "~/utils/ai/localErrors";
import { rateWindow } from "~/utils/ai/loadProgress";
import { callableErrorCode } from "~/utils/ai/cloudErrors";
import {
  analyzeInCloud,
  getCloudAllowance,
  type CloudAllowance,
} from "~/utils/ai/cloudModel";
import {
  AI_LANGUAGES,
  CLOUD_TRANSCRIPT_CHARS,
  PREVIEW_TRANSCRIPT_CHARS,
  MAX_BACKGROUND_CHARS,
  MAX_KNOWN_CHARS,
  MAX_KNOWN_FACT_CHARS,
  MAX_KNOWN_FACTS,
  MAX_QUESTION_CHARS,
  type AiAsk,
  type AiLanguage,
  type ChatInsights,
} from "~/functions/src/ai/insights";
import type { PreviewLocked } from "~/functions/src/ai/preview";
import {
  useLibrary,
  type KnownFact,
  type SavedReading,
} from "~/composables/useLibrary";
import {
  forgetLocalAiFailure,
  rememberLocalAiFailure,
} from "~/utils/library/device";

type Mode = "local" | "cloud";

const props = defineProps<{
  /**
   * Shown in the AI flow over the analyzer's results
   * (components/ai/AiFlow.vue) rather than as a page of its own: with the
   * chat on screen there and the question picked.
   */
  embedded?: boolean;
  /**
   * With `embedded`: the AI tab of the results (components/charts/Results.vue)
   * rather than the flow over them. Nothing is sent on its own there, and
   * the page stays where it is when the tab opens.
   */
  inline?: boolean;
  ask?: string;
  chat?: SharedChatState;
  /** Who the reader is, if the analyzer asked already. */
  reader?: string | null;
}>();
const emit = defineEmits<{
  /** Back to the results, in the AI flow. */
  close: [];
  /** "Choose your chat" after the sample, in the AI flow. */
  ownChat: [];
  /** A reading is being made, or no longer: don't take the page away. */
  busy: [boolean];
}>();

const { t, locale } = useI18n();
const localePath = useLocalePath();
/**
 * This analyzer's own markup: the results' AI tab and the flow over it can
 * both be on the page, with the same ids.
 */
const root = ref<HTMLElement | null>(null);
const find = (selector: string) =>
  root.value?.querySelector<HTMLElement>(selector) ?? null;
// In the AI flow the page it is on is the analyzer, but a new subscriber
// comes back here, to the free preview they paid for (pages/subscribe.vue),
// as from this page. The report's and the coach's links too.
const aiPagePath = localePath("/tools/ai-chat-analyzer");
if (props.embedded) provide(SUBSCRIBE_FROM, aiPagePath);
const subscribeLink = useSubscribeLink(props.embedded ? aiPagePath : undefined);
const breadcrumbs = props.embedded
  ? []
  : useToolBreadcrumbs("toolsHub.toolAiTitle");
const { baseUrl } = useRuntimeConfig().public;

if (!props.embedded)
  useSeoMeta({
    title: () => t("toolsAi.seoTitle"),
    description: () => t("toolsAi.seoDescription"),
    ogTitle: () => t("toolsAi.ogTitle"),
    ogDescription: () => t("toolsAi.ogDescription"),
    ogType: "website",
    // The locale's own address, as the canonical has it: the English one
    // without a slash sent every shared /de/ or /es/ link to the English page.
    ogUrl: () => `${baseUrl}${localePath("/tools/ai-chat-analyzer")}`,
  });

const subscriptionStore = useSubscriptionStore();
const { isSubscriptionValid } = storeToRefs(subscriptionStore);

const cloudCredentials = () => ({
  email: subscriptionStore.getEmail!,
  subscriptionId: subscriptionStore.getSubscriptionId!,
});

/** Cloud analyses left today; shown on the cloud card for subscribers. */
const allowance = ref<CloudAllowance | null>(null);
async function refreshAllowance() {
  if (!isSubscriptionValid.value) return;
  try {
    allowance.value = await getCloudAllowance(
      useNuxtApp().$functions,
      cloudCredentials(),
    );
  } catch (err) {
    // Only a hint: the analysis itself still enforces the limit.
    console.warn("Could not load the AI allowance:", err);
  }
}
watch(isSubscriptionValid, (valid) => {
  if (valid) void refreshAllowance();
  else allowance.value = null;
});
onMounted(() => void refreshAllowance());

const messages = ref<ChatMessage[] | null>(null);
const insights = ref<ChatInsights | null>(null);
/**
 * The reading just made here, not one reopened from the library: only it is
 * tracked as seen and asked to be rated.
 */
const freshInsights = shallowRef<ChatInsights | null>(null);
const fresh = computed(
  () => !!insights.value && insights.value === freshInsights.value,
);
const ranOn = ref<Mode | null>(null);
const running = ref<Mode | null>(null);
const progress = ref<AiProgress | null>(null);
const errorKey = ref<string | null>(null);
const errorMode = ref<Mode | null>(null);
const localModel = ref<LocalModel | null>(null);
const localCrashed = ref(false);

/** Participants by message count, for "which one is you?". */
const people = computed<string[]>(() => {
  if (!messages.value) return [];
  const counts = new Map<string, number>();
  for (const m of participantMessages(messages.value) as ChatMessage[]) {
    counts.set(m.author, (counts.get(m.author) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name]) => name);
});
const me = ref<string | null>(null);
const question = ref<string | null>(null);
const customQuestion = ref("");
/**
 * What the reader says the chat doesn't show ("we broke up in July"), as
 * typed: anonymized only on its way to the model (askFor), and the coach's
 * too. It belongs to this chat, so another chat starts without it.
 */
const background = ref("");

/**
 * Ready-made questions; some only make sense once we know who "I" is. A
 * seasonal one joins while it is in season, or when a link asked it. Free
 * ones come before those for subscribers only.
 */
const inSeason = useSeasonalQuestions();
const linkedSeasonal = ref<string | null>(null);
const presets = computed(() =>
  [
    ...SEASONAL_QUESTIONS.filter(
      (q) => inSeason.value.includes(q.id) || q.id === linkedSeasonal.value,
    ).map((p) => ({ ...p, label: t(`toolsAi.ask_${p.id}`) })),
    ...AI_QUESTIONS.map((p) => ({ ...p, label: t(`toolsAi.ask_${p.id}`) })),
    { id: "custom", needsMe: false, label: t("toolsAi.askCustom") },
  ]
    .filter((p) => offers(p.id))
    .sort((a, b) => freeFirst(a.id, b.id)),
);
/**
 * "Question first": nothing about one person in a group, and no ready-made
 * questions again for a chat that came with picked ones.
 */
function offers(id: string) {
  if (!questionFirst.on.value || !messages.value || isSample.value) return true;
  if ([props.ask, question.value, linkedSeasonal.value, "custom"].includes(id))
    return true;
  if (people.value.length > 2 && isPairQuestion(id)) return false;
  return isSeasonalQuestion(id) || !questionFirst.forChat(messages.value);
}
/** A seasonal question named by a link opens even out of season. */
const offerLinked = (id: unknown) => {
  if (typeof id === "string" && isSeasonalQuestion(id)) {
    linkedSeasonal.value = id;
  }
};

// Arriving from the analyzer's "Ask AI about this chat" card, or from a
// landing page with its question picked. The page is prerendered and
// hydrates with the route it was rendered with, which had no query, so
// ?ask= and ?source= are read once it is mounted: read in setup, every
// question a link picked was dropped.
const router = useRouter();
const mounted = ref(false);
const importedMessenger = ref<Messenger>();
const messenger = computed(() =>
  getSupportedMessenger(
    importedMessenger.value ??
      (mounted.value ? router.currentRoute.value.query.messenger : undefined),
  ),
);
const isWhatsApp = computed(() => messenger.value.id === "whatsapp");
const guidePath = computed(() =>
  localePath(messengerGuideLocation(messenger.value)),
);
let source: AiSource = "tool";
/**
 * The question asked before the upload that this reading is for
 * (utils/questionFirst.js), from its card on the results.
 */
const questionFirst = useQuestionFirst();
const aiFlow = useAiFlow();
const mine = shallowRef<ShownQuestion | null>(null);
/**
 * ?coach=reply, from "What should I reply?": the reader came for reply help,
 * so once there's a reading the page goes to the coach, set to reply.
 */
const coachFirst = ref(false);
onMounted(() => {
  mounted.value = true;
  if (props.embedded) {
    source = props.inline ? "results_tab" : "results";
    offerLinked(props.ask);
    if (props.ask && presets.value.some((p) => p.id === props.ask)) {
      question.value = props.ask;
      linkAsked.value = true;
      autoArmed = !props.inline && choseLocal() === null;
    }
    if (questionFirst.on.value && !props.inline) {
      const asked = questionFirst.asking(props.chat?.messages);
      // Not when a ready-made question was tapped instead.
      if (asked && props.ask === questionTarget(asked.id, props.chat?.sample)) {
        mine.value = asked;
        if (props.ask === "custom") customQuestion.value = mine.value.text;
      }
      autoArmed = autoArmed && aiFlow.tapped.value;
      aiFlow.tapped.value = false;
    }
    if (props.chat?.messages?.length) {
      void onChatLoaded({
        analysis: { messages: props.chat.messages },
        messenger: props.chat.messenger,
        sample: props.chat.sample,
        me: props.reader,
      });
    }
    return;
  }
  const {
    ask,
    source: from,
    coach,
    try: attempt,
  } = router.currentRoute.value.query;
  // "shared": from a reading someone sent them (pages/s.vue); "wrapped":
  // from the last slide of the visitor's own Wrapped story
  if (from === "results" || from === "shared" || from === "wrapped") {
    source = from;
  }
  coachFirst.value = coach === "reply";
  offerLinked(ask);
  // Back from subscribing for a Pro question: it stays picked.
  let proAsk: string | null = null;
  try {
    proAsk = sessionStorage.getItem(PRO_ASK_KEY);
    sessionStorage.removeItem(PRO_ASK_KEY);
  } catch {
    // Storage blocked: nothing kept.
  }
  if (!ask && proAsk && isProQuestion(proAsk)) {
    offerLinked(proAsk);
    question.value = proAsk;
    linkAsked.value = true;
  }
  // Typed into "Ask your chat" in the hub (pages/chats.vue), handed over in
  // memory: a question of their own, and it leads rather than the chat's
  // last reading.
  if (hubQuestion.value) askAsReading(hubQuestion.value);
  if (!question.value && presets.value.some((p) => p.id === ask)) {
    question.value = ask as string;
    linkAsked.value = true;
  }
  // ?ask=year, from Wrapped: their year, asked in their words they can
  // still change. A typed question rather than a preset, since the sample
  // chat has readings for the presets only (static/sample/ai/).
  if (!question.value && ask === "year") {
    question.value = "custom";
    customQuestion.value = t("wrappedAi.question", { year: getTargetYear() });
    linkAsked.value = true;
  }
  // ?ask=present, from the present on the home page: the best present for
  // the other person, asked as a typed question like ?ask=year.
  if (!question.value && ask === "present") {
    question.value = "custom";
    customQuestion.value = t("homeLanding.features.aiQuestion");
    linkAsked.value = true;
  }
  // ?try=sample, from a sent reading's "Try the sample first"
  if (attempt === "sample") dropzone.value?.loadSample();
});

const hubQuestion = useState<string | null>("hub_question", () => null);
/** A hub question for the coach of the reading on screen, until the coach is there. */
const forCoach = ref<string | null>(null);

/** A typed question that leads: the next reading answers it. */
function askAsReading(asked: string) {
  question.value = "custom";
  customQuestion.value = asked;
  linkAsked.value = true;
}

/** The question came with the link, so the page leads with answering it. */
const linkAsked = ref(false);
/** "Change the question or add context", opened. */
const askOpen = ref(false);

const askBlocked = computed(
  () =>
    !me.value &&
    people.value.length > 1 &&
    !!presets.value.find((p) => p.id === question.value)?.needsMe,
);

/** The question as the reader sees it, for the top of the report. */
const askedQuestion = computed(() =>
  question.value === "custom"
    ? customQuestion.value.trim()
    : (presets.value.find((p) => p.id === question.value)?.label ?? ""),
);
/**
 * The same with the other person's name (utils/questionFirst.js), only on the
 * screen: what is sent, kept and shared says "they".
 */
const withName = (asked: string) =>
  mine.value?.text === asked ? mine.value.shown : asked;
const shownQuestion = computed(() => withName(askedQuestion.value));
/**
 * The question as the model gets it: a preset with a prompt of its own
 * (utils/ai/questions.js) asks it, with what to check in the chat, in place
 * of the short label the reader sees.
 */
const modelQuestion = computed(() =>
  presets.value.find((p) => p.id === question.value && "prompt" in p)
    ? t(`toolsAi.prompt_${question.value}`)
    : askedQuestion.value,
);
/**
 * The cloud card and its button first, the rest of the ask behind a toggle.
 * Still so while the ask is open and its question emptied to write another:
 * the box being typed in stays where it is.
 */
const askedFirst = computed(
  () =>
    linkAsked.value &&
    (!!askedQuestion.value || askOpen.value) &&
    !sampleNeedsOwnChat.value,
);

const ownQuestion = ref<HTMLTextAreaElement | null>(null);
/**
 * A question's chip. "Ask your own question" replaces the link's, so the page
 * goes back to its usual order, the ask on top: with the link's still leading,
 * the ask folded away at the first letter. That moves the box, so go with it.
 */
function pickQuestion(id: string) {
  question.value = question.value === id ? null : id;
  if (question.value !== "custom" || !linkAsked.value) return;
  linkAsked.value = false;
  askOpen.value = false;
  void nextTick(() => {
    ownQuestion.value?.scrollIntoView({ block: "center" });
    ownQuestion.value?.focus({ preventScroll: true });
  });
}
/**
 * A question for subscribers only (utils/ai/questions.js `pro`): no free
 * preview and no on-device reading. `proLocked`: picked by someone who isn't
 * subscribed, so the cloud button leads to Pro.
 */
const proQuestion = computed(() => isProQuestion(question.value));
const proLocked = computed(
  () => proQuestion.value && !isSubscriptionValid.value,
);
/** Kept across the trip to /subscribe, which only takes the bare path back. */
const PRO_ASK_KEY = "ai-pro-ask";
function unlockPro() {
  try {
    sessionStorage.setItem(PRO_ASK_KEY, question.value ?? "");
  } catch {
    // Storage blocked: they pick the question again when they're back.
  }
  analyticsTools.ctaClick("ai", "subscribe", null, question.value ?? undefined);
  void router.push(subscribeLink.value);
}

/** What was asked, as a report keeps it: the preset's id, or null for none. */
const askedPreset = computed(() =>
  askedQuestion.value ? question.value : null,
);
/**
 * A reading about the two of them, which they can send to the other person:
 * written about both by name even once the reader said who they are.
 */
const aboutBothOf = computed(() =>
  me.value && !writeToReader(askedPreset.value, people.value)
    ? people.value.find((person) => person !== me.value)
    : null,
);

/**
 * Who the reader is, what they ask and what they add, as the model gets it:
 * in the chat's placeholders, and anonymized like the chat (buildDigest).
 * Who they are only when the reading is written to them (writeToReader).
 */
function askFor(
  names: Record<string, string>,
  anonymize: (_text: string) => string,
): AiAsk | undefined {
  const ask: AiAsk = {
    me: writeToReader(askedPreset.value, people.value)
      ? Object.keys(names).find((alias) => names[alias] === me.value)
      : undefined,
    question: readerText(anonymize, modelQuestion.value, MAX_QUESTION_CHARS),
    background: readerText(anonymize, background.value, MAX_BACKGROUND_CHARS),
    // A Pro question is one the function shapes the reading for by its id.
    preset: proQuestion.value ? (question.value as AiAsk["preset"]) : undefined,
    known: knownFacts(anonymize, knownTexts.value, {
      count: MAX_KNOWN_FACTS,
      chars: MAX_KNOWN_FACT_CHARS,
      total: MAX_KNOWN_CHARS,
    }),
  };
  return ask.me || ask.question || ask.background || ask.known
    ? ask
    : undefined;
}
/** What the report is based on, counted by us rather than said by the model. */
const coverage = ref<{
  total: number;
  from: string;
  to: string;
  read: number;
  parts: number;
} | null>(null);

/** The report as shown, and as a share link carries it. */
const reportQuestion = ref("");
/** What it was asked, for whether it can be sent (utils/ai/sendReading.js). */
const reportAsked = ref<AiReportData["asked"]>(null);
/** The language it is written in, which can differ from the page's. */
const reportLanguage = ref<AiLanguage | null>(null);
/** Set when the report is the free cloud preview. */
const locked = ref<PreviewLocked | null>(null);
/** The messages the reading quotes, and the numbers its badges draw. */
const quotes = shallowRef<AiReportData["quotes"]>(null);
const facts = shallowRef<AiReportData["facts"]>(null);
/** The messages around the story's moments. */
const moments = shallowRef<AiReportData["moments"]>(null);
/**
 * The visitor's group in the preview test (utils/ai/previewTest.js), drawn
 * when their first preview comes on screen, before it renders.
 */
const previewArm = ref<string | null>(null);
watch(
  locked,
  (shown) => {
    if (!shown || previewArm.value) return;
    const { arm, assigned } = assignPreviewArm({
      search: window.location.search,
    });
    previewArm.value = arm;
    analyticsTools.aiPreviewTest(PREVIEW_TEST, arm, assigned);
  },
  { flush: "sync" },
);
/** The coach under the reading: where a quote opens and a question goes. */
const coach = ref<{
  openCitation: (_id: string, _fromReading?: boolean) => void;
  prefill: (_text: string) => void;
} | null>(null);
// The hub's question goes into the coach's box once the coach is on screen.
watch(coach, (shown) => {
  if (!shown || !forCoach.value) return;
  shown.prefill(forCoach.value);
  forCoach.value = null;
});
/** What the share picture is drawn from, for the reading on screen. */
const imageCard = shallowRef<ImageCard | null>(null);
/** The share picture made of the reading on screen, kept with it. */
const sharePicture = shallowRef<{ shown: unknown; kept: KeptPicture } | null>(
  null,
);
const keptPicture = computed(() =>
  sharePicture.value && sharePicture.value.shown === insights.value
    ? sharePicture.value.kept
    : null,
);
/** The Share block, whose link the cover's share icon shares. */
const shareBlock = ref<{ share: () => void; retry: () => void } | null>(null);
/** The share picture is being drawn: the reading's cover stands in. */
const pictureDrawing = ref(false);
/** Drawing it failed, and why: the cover says so. */
const pictureFailed = ref<"retry" | "limit" | "refused" | null>(null);
watch(insights, () => {
  pictureDrawing.value = false;
  pictureFailed.value = null;
});
/** The reading can go to the other person too, from the share card. */
const canSend = computed(
  () =>
    !!report.value &&
    !isSample.value &&
    people.value.length === 2 &&
    canSendReading(report.value),
);
/** Who that is, once the reader has said which side they are. */
const sendTo = ref<string | null>(null);
/** False while a saved reading's picture is looked up: not drawn twice. */
const pictureLooked = ref(true);

/** Kept with the reading, so coming back shows it instead of drawing again. */
function keepPicture(kept: KeptPicture) {
  sharePicture.value = { shown: insights.value, kept };
  if (savedId.value && messages.value && insights.value) {
    void library.keepSharePicture(messages.value, insights.value.summary, kept);
    return;
  }
  try {
    const saved = JSON.parse(sessionStorage.getItem(REPORT_KEY) ?? "null");
    if (!saved) return;
    sessionStorage.setItem(
      REPORT_KEY,
      JSON.stringify({ ...saved, picture: kept }),
    );
  } catch {
    // Storage blocked or full: the picture just won't survive a reload.
  }
}
// Back from subscribing with the preview still shown: get the full report.
watch(
  // Not after an error: that would retry in a loop. Not for an earlier
  // reading picked from a saved chat's history, either: that's a look back.
  () =>
    !!locked.value &&
    isSubscriptionValid.value &&
    !running.value &&
    !errorKey.value &&
    !lookingBack.value,
  (upgrade) => {
    if (!upgrade) return;
    // Back to the cards, where the progress and any error show.
    insights.value = null;
    upgrading = true;
    void run("cloud");
  },
);

/** Set by the re-run after subscribing, for the reading it brings. */
let upgrading = false;
/**
 * Whether the reading on screen is seen, and read to its end: once each per
 * reading. Not for one reopened from the library.
 */
let reportObserver: IntersectionObserver | null = null;
let endTimer: ReturnType<typeof setTimeout> | undefined;
const READ_TO_END_MS = 1500;
watch(
  insights,
  (shown) => {
    reportObserver?.disconnect();
    reportObserver = null;
    clearTimeout(endTimer);
    if (!shown || !fresh.value) return;
    const section = find("#ai-report");
    const end = section?.querySelector(".report-disclaimer");
    if (!section || !end || !("IntersectionObserver" in window)) return;
    const mode = sampleShown.value
      ? ranOn.value === "cloud"
        ? "sample"
        : "sample_local"
      : locked.value
        ? "preview"
        : (ranOn.value ?? "cloud");
    const afterUpgrade = upgrading;
    upgrading = false;
    const { people, dynamics, topics, highlights } = locked.value ?? {};
    const sectionsLocked =
      (people ?? 0) + (dynamics ?? 0) + (topics ?? 0) + (highlights ?? 0);
    const arm = locked.value ? previewArm.value : null;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === section) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(section);
          analyticsTools.aiReportViewed(
            mode,
            afterUpgrade,
            sectionsLocked,
            arm,
          );
          continue;
        }
        // The end must stay on screen a moment: right after the reading
        // renders it passes through view before the page scrolls to its top.
        clearTimeout(endTimer);
        if (!entry.isIntersecting) continue;
        endTimer = setTimeout(() => {
          observer.unobserve(end);
          analyticsTools.aiReportReadToEnd(mode, afterUpgrade);
        }, READ_TO_END_MS);
      }
    });
    observer.observe(section);
    observer.observe(end);
    reportObserver = observer;
  },
  { flush: "post" },
);
onBeforeUnmount(() => {
  reportObserver?.disconnect();
  clearTimeout(endTimer);
});

const report = computed<AiReportData | null>(() =>
  insights.value
    ? {
        kind: "ai",
        version: 1,
        insights: insights.value,
        question: reportQuestion.value,
        asked: reportAsked.value,
        language: reportLanguage.value,
        ranOn: ranOn.value ?? "local",
        coverage: coverage.value,
        locked: locked.value,
        imageCard: imageCard.value,
        quotes: quotes.value,
        facts: facts.value,
        moments: moments.value,
      }
    : null,
);
const shownReport = computed(
  () =>
    report.value && {
      ...report.value,
      question: withName(report.value.question),
    },
);
/** Why this device can't run the on-device AI, once checked; null if it can. */
const localUnavailable = ref<LocalUnavailable | null>(null);
/** The model it would have run there: how big a download it can't take. */
const unavailableModel = ref<LocalModel | null>(null);
const modelDownloaded = ref(false);
/** Today's cloud analyses are used up: nothing to fall back to. */
const cloudSpent = computed(
  () =>
    freeBlocked.value ||
    (isSubscriptionValid.value && allowance.value?.remaining === 0),
);
/** "Question first": no free question now, only tomorrow or with Pro. */
const freeBlocked = computed(
  () =>
    questionFirst.on.value &&
    !isSubscriptionValid.value &&
    !isSample.value &&
    !proLocked.value &&
    questionFirst.free.value !== "free",
);
const dataWarning = ref(false);
const meteredReason = ref<"cellular" | "unknown" | null>(null);

const downloadGb = computed(() =>
  (
    ((localModel.value ?? unavailableModel.value)?.downloadMb ?? 0) / 1000
  ).toLocaleString(locale.value, {
    maximumFractionDigits: 1,
  }),
);

// The cloud writes every language in AI_LANGUAGES; any other locale gets
// English. On device, onDeviceLanguage narrows it further.
const language = computed<AiLanguage>(() =>
  locale.value in AI_LANGUAGES ? (locale.value as AiLanguage) : "en",
);

/** The sample chat is on screen ("Try With Sample Chat"). */
const isSample = ref(false);
/**
 * Its readings, made in advance in this language (utils/ai/sample.ts): while
 * they're here, the cloud card shows those instead of asking the cloud.
 * Shallow: they never change, and a reading is copied before it's shown,
 * which a reactive proxy can't be.
 */
const sampleReadings = shallowRef<SampleReadings | null>(null);
/** Looking them up, so a quick click waits rather than asking the cloud. */
let sampleLookup: Promise<void> = Promise.resolve();
function findSampleReadings() {
  sampleReadings.value = null;
  const chat = messages.value;
  findSampleLocalReadings();
  if (!isSample.value || !chat) return;
  sampleLookup = loadSampleReadings(sampleLanguage(language.value)).then(
    (readings) => {
      if (!readings || messages.value !== chat) return;
      const { digest } = buildDigest(chat, CLOUD_TRANSCRIPT_CHARS);
      if (matchesSample(readings, digest)) sampleReadings.value = readings;
    },
  );
}
watch(language, findSampleReadings);

/**
 * Private mode's readings of the sample, by the model this device would run
 * (utils/ai/sample.ts): shown instead of downloading it. Looked up once the
 * device check has picked the model.
 */
const sampleLocalReadings = shallowRef<SampleReadings | null>(null);
let sampleLocalLookup: Promise<void> = Promise.resolve();
function findSampleLocalReadings() {
  sampleLocalReadings.value = null;
  const chat = messages.value;
  const model = localModel.value;
  if (!isSample.value || !chat || !model) return;
  sampleLocalLookup = loadSampleReadings(
    onDeviceLanguage(language.value),
    sampleLocalKind(model),
  ).then((readings) => {
    if (!readings || messages.value !== chat || localModel.value !== model) {
      return;
    }
    const { digest } = buildDigest(chat, CLOUD_TRANSCRIPT_CHARS);
    if (matchesSample(readings, digest)) sampleLocalReadings.value = readings;
  });
}
watch(localModel, findSampleLocalReadings);

/** The sample's made-in-advance reading on screen, in the mode it shows. */
const sampleShown = computed(() =>
  ranOn.value === "cloud"
    ? sampleReadings.value
    : ranOn.value === "local"
      ? sampleLocalReadings.value
      : null,
);
/**
 * The sample's cloud readings open with one picture made in advance (on the
 * dev project, never production), captioned here with each reading's vibe.
 */
const samplePicture = ref<string | null>(null);
watch(
  () =>
    (sampleShown.value && ranOn.value === "cloud" && insights.value) || null,
  (shown) => {
    samplePicture.value = null;
    if (!shown) return;
    captionShareImage(SAMPLE_PICTURE_URL, {
      title: shown.vibe,
      kicker: t("toolsAi.imageKicker"),
      footer: "whatsanalyze.com",
    }).then(
      (picture) => {
        if (insights.value === shown) samplePicture.value = picture;
      },
      // No picture is still a whole reading.
      (error) => console.warn("Could not caption the sample picture", error),
    );
  },
);
/** A made-in-advance reading is "being read": no stages, nothing to keep open. */
const sampleRunning = ref(false);
/** A question of the visitor's own: the sample has no reading for it. */
// The sample has readings for the ready-made questions only: a typed or a
// seasonal one needs the reader's own chat.
const sampleNeedsOwnChat = computed(
  () =>
    !!sampleReadings.value &&
    (question.value === "custom" || isSeasonalQuestion(question.value ?? "")),
);

// A saved chat keeps every reading with it (composables/useLibrary.ts), so
// coming back, even days later, shows the last one and never runs it again.
const library = useLibrary();
/** The saved chat on screen, if it is one. */
const savedId = ref<string | null>(null);
/** Its readings, newest first, and which of them is shown. */
const readings = ref<SavedReading[]>([]);
const readingId = ref<string | null>(null);
/**
 * What its earlier readings found, minus what the reader removed in the hub
 * (utils/library/known.js): sent along with the next cloud request, so it
 * builds on them.
 */
const known = ref<KnownFact[]>([]);
const knownTexts = computed(() => known.value.map((fact) => fact.text));
/** The earlier findings the reading being saved was sent with, names in. */
let sentKnown: string[] = [];
/** Before a cloud request: what is replaced, and what is sent along. */
const cloudConsent = computed(() => {
  const consent = questionFirst.on.value
    ? askPrivacy(t)
    : t("toolsAi.cloudConsent");
  return knownTexts.value.length
    ? `${consent} ${t("toolsAi.cloudConsentKnown")}`
    : consent;
});
/** "Question first" points to private mode only where it runs. */
const chooseText = computed(() => {
  if (!questionFirst.on.value) return t("toolsAi.chooseText");
  const cloud = t("questionFirst.choose");
  return localModel.value
    ? `${cloud} ${t("questionFirst.choosePrivate")}`
    : cloud;
});

function showReport(r: AiReportData) {
  insights.value = r.insights;
  // Readings kept before the card was saved with them: rebuilt from names.
  imageCard.value =
    r.imageCard ??
    (r.ranOn === "cloud" && !r.locked
      ? imageCardFromNamed(r.insights, people.value)
      : null);
  reportQuestion.value = r.question;
  reportAsked.value = r.asked ?? null;
  reportLanguage.value = r.language ?? null;
  ranOn.value = r.ranOn;
  coverage.value = r.coverage ?? null;
  locked.value = r.locked ?? null;
  quotes.value = r.quotes ?? null;
  facts.value = r.facts ?? null;
  moments.value = r.moments ?? null;
}

/** The saved reading on screen, if any. */
const savedReading = computed(
  () => readings.value.find((r) => r.id === readingId.value) ?? null,
);
/**
 * Rated before it was shown: no thumbs. Set when a reading is shown, so a
 * vote given now keeps its thanks and reasons on screen.
 */
const ratedBefore = ref(false);
/** A vote on a fresh reading the library hasn't kept yet. */
let pendingRating: { summary: string; rating: "up" | "down" } | null = null;

function keepRating(rating: "up" | "down") {
  const kept = savedReading.value;
  if (kept) {
    kept.rated = rating;
    void library.rateReading(kept.id, rating);
  } else if (report.value) {
    pendingRating = { summary: report.value.insights.summary, rating };
  }
}

function showReading(reading: SavedReading) {
  readingId.value = reading.id;
  ratedBefore.value = !!reading.rated;
  showReport(reading.report);
  const shown = insights.value;
  const chat = messages.value;
  if (!shown || !chat) return;
  pictureLooked.value = false;
  void library
    .sharePicture(chat, shown.summary)
    .then((kept) => {
      if (kept && insights.value === shown)
        sharePicture.value = { shown, kept };
    })
    .finally(() => (pictureLooked.value = true));
}
/** An earlier reading than the newest is on screen. */
const lookingBack = computed(
  () => !!readingId.value && readingId.value !== readings.value[0]?.id,
);

// Which participant is "me", so the AI never asks twice.
// Picked before the chat's save is done: written once it is.
watch(me, async (name) => {
  const chat = messages.value;
  const id = savedId.value ?? (chat ? await library.savedIdFor(chat) : null);
  if (id && messages.value === chat) void library.setMe(id, name);
});

// "Don't keep" or "Forget" while the reading is on screen: from here on it
// is an unsaved chat, whose reading the tab keeps.
watch(
  () =>
    !!savedId.value && library.ready.value && !library.chatById(savedId.value),
  (gone) => {
    if (!gone) return;
    savedId.value = null;
    readings.value = [];
    readingId.value = null;
    known.value = [];
    if (insights.value) saveReport();
  },
);

// The last report of a chat that isn't saved, per tab, so leaving the page
// and coming back doesn't lose it, and a free preview isn't spent twice on
// the same chat.
const REPORT_KEY = "ai-report";

function saveReport() {
  if (savedId.value && report.value) {
    const id = savedId.value;
    void library.addReading(id, report.value, sentKnown).then((reading) => {
      if (!reading) return;
      // What this reading found is known from here on.
      void library.known(id).then((facts) => {
        if (savedId.value === id) known.value = facts;
      });
      if (pendingRating?.summary === reading.report.insights.summary) {
        reading.rated = pendingRating.rating;
        void library.rateReading(reading.id, pendingRating.rating);
      }
      pendingRating = null;
      readings.value = [reading, ...readings.value];
      readingId.value = reading.id;
    });
    return;
  }
  try {
    sessionStorage.setItem(
      REPORT_KEY,
      JSON.stringify({
        chat: chatFingerprint({ chatObject: messages.value }),
        report: report.value,
      }),
    );
  } catch {
    // Storage blocked or full: the report just won't survive a reload.
  }
}

async function restoreReport() {
  const chat = messages.value;
  savedId.value = await library.savedIdFor(chat);
  if (messages.value !== chat) return;
  const asked = hubQuestion.value;
  hubQuestion.value = null;
  readings.value = [];
  readingId.value = null;
  known.value = [];
  if (savedId.value) {
    known.value = await library.known(savedId.value);
    const remembered = library.chatById(savedId.value)?.me;
    if (remembered && people.value.includes(remembered)) me.value = remembered;
    readings.value = await library.readings(savedId.value);
    // ?reading=<id>, from the hub: that one rather than the newest.
    const wanted = router.currentRoute.value.query.reading;
    const reading =
      readings.value.find((r) => r.id === wanted) ?? readings.value[0];
    if (reading) showReading(reading);
    // Asked in the hub about a chat that has a reading: the conversation goes
    // on in its coach, rather than a second reading of the same chat.
    if (reading && asked) {
      forCoach.value = asked;
      question.value = null;
      customQuestion.value = "";
      linkAsked.value = false;
    }
    return;
  }
  try {
    const saved = JSON.parse(sessionStorage.getItem(REPORT_KEY) ?? "null");
    if (saved?.chat !== chatFingerprint({ chatObject: messages.value })) return;
    showReport(saved.report);
    if (saved.picture)
      sharePicture.value = { shown: insights.value, kept: saved.picture };
  } catch {
    // Unreadable or blocked: start without it.
  }
}

/**
 * A free preview this saved chat already had: shown again rather than
 * spending another, e.g. after picking an earlier on-device reading.
 */
function showKeptPreview() {
  const preview = readings.value.find(
    (r) =>
      r.report.locked &&
      (!mine.value || r.report.question === askedQuestion.value),
  );
  if (preview) showReading(preview);
  return !!preview;
}

/**
 * One of several questions of their own was tapped: its reading if it has
 * one, not the chat's last one, which answers another.
 */
function showOnlyMine() {
  const asked = askedQuestion.value;
  if (!insights.value || reportQuestion.value === asked) return;
  const kept = readings.value.find((r) => r.report.question === asked);
  if (kept) {
    showReading(kept);
    return;
  }
  insights.value = null;
  locked.value = null;
  readingId.value = null;
}

/** The reading on screen answers the question picked before the upload. */
function markMineAnswered() {
  if (!mine.value) return;
  const typed = question.value === "custom";
  if (typed && askedQuestion.value !== mine.value.text) return;
  if (props.embedded && question.value !== props.ask) return;
  questionFirst.answered(mine.value.id, messages.value);
}

/** The reader, answered after the chat went on screen. */
function onMe(name: string) {
  if (people.value.includes(name)) me.value = name;
}
// In the results' tab the question is asked over the results, with the tab
// open already.
watch(
  () => props.reader,
  (name) => {
    if (props.inline && name && !me.value) onMe(name);
  },
);
watch(running, (mode) => emit("busy", mode !== null));

/** A reading is on screen: show it, or the coach for whoever came for it. */
function showWhereNext() {
  // ?coach=open, from a conversation in the hub: back to where it was held.
  const target =
    coachFirst.value ||
    forCoach.value ||
    router.currentRoute.value.query.coach === "open"
      ? find(".coach")
      : find("#ai-report");
  (target ?? find("#ai-report"))?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

async function onChatLoaded(payload: {
  analysis: unknown;
  messenger?: Messenger;
  sample?: boolean;
  /** The visitor's answer to "Which one is you?" in the upload box. */
  me?: string | null;
}) {
  importedMessenger.value = payload.sample ? undefined : payload.messenger;
  messages.value = (payload.analysis as { messages: ChatMessage[] }).messages;
  insights.value = null;
  errorKey.value = null;
  background.value = "";
  isSample.value = !!payload.sample;
  findSampleReadings();
  // Back from subscribing: the full reading answers what they had asked.
  if (!props.embedded && isSubscriptionValid.value && !question.value) {
    mine.value = questionFirst.asking(messages.value);
    if (mine.value) askAsReading(mine.value.text);
  }
  await restoreReport();
  // The sample's readings are from one side, and nobody says which.
  if (questionFirst.on.value && isSample.value) me.value = SAMPLE_READER;
  if (props.embedded && mine.value) showOnlyMine();
  // Answered in the upload box just now; the saved chat may not have it yet.
  if (payload.me && people.value.includes(payload.me)) me.value = payload.me;
  const crash = takeCrashedRun();
  if (crash) {
    autoArmed = false;
    // The question went with the page; one they typed isn't kept.
    const asked = choseLocal();
    if (!question.value && AI_QUESTIONS.some((q) => q.id === asked)) {
      question.value = asked;
    }
  }
  maybeAutoSend();
  // requestDevice can take a moment on some drivers: scroll first.
  // The results' AI tab opens where the reader already is.
  if (!props.inline) {
    void nextTick(() =>
      insights.value
        ? showWhereNext()
        : find(askedFirst.value ? "#ai-cloud" : "#ai-choose")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          }),
    );
  }
  // Before anyone clicks: a device that can't run it is pointed at the cloud
  // now, not after a download (utils/ai/localCheck.js).
  const check = await checkLocalModel();
  localUnavailable.value = check.unavailable;
  localModel.value = check.unavailable ? null : check.model;
  unavailableModel.value = check.unavailable ? check.model : null;
  if (check.unavailable) analyticsTools.aiLocalUnavailable(check.unavailable);
  if (crash) {
    analyticsTools.error("ai", "local:crashed");
    analyticsTools.aiFailed("local", "crashed", crash.phase);
    reportLocalFailure("crashed", crash.model, crash.phase);
    rememberLocalAiFailure({ reason: "crashed", ...crash });
  }
  // Also when the GPU is gone since: what happened, and the way on.
  localCrashed.value = !!crash;
  if (crash) {
    // Far below the cloud card on a phone: nobody scrolled there to find out
    // why the page had reloaded.
    void nextTick(() =>
      find(".ai-error")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      }),
    );
  }
  if (localModel.value) {
    // The tab died running the 2B model: next time, the 1B one.
    if (crash?.model === localModel.value.id) {
      localModel.value = smallerModel(localModel.value) ?? localModel.value;
    }
    modelDownloaded.value = await isModelDownloaded(localModel.value);
  }
}

function reset() {
  importedMessenger.value = undefined;
  messages.value = null;
  isSample.value = false;
  sampleReadings.value = null;
  sampleLocalReadings.value = null;
  me.value = null;
  question.value = null;
  linkAsked.value = false;
  askOpen.value = false;
  customQuestion.value = "";
  background.value = "";
  insights.value = null;
  errorKey.value = null;
}

/** The digest the cloud would get; built once per chat, not per keystroke. */
const previewDigest = computed(() => {
  if (!messages.value) return null;
  try {
    return buildDigest(
      messages.value,
      isSubscriptionValid.value
        ? CLOUD_TRANSCRIPT_CHARS
        : PREVIEW_TRANSCRIPT_CHARS,
      { ids: true },
    );
  } catch {
    return null;
  }
});
/**
 * Exactly what the cloud would receive, so nobody has to take our word:
 * the reader's question and background included, as anonymized.
 */
const cloudPreview = computed(() => {
  if (!previewDigest.value) return "";
  const {
    digest,
    names,
    anonymize,
    messages: anonymized,
  } = previewDigest.value;
  const counted = readingFacts(
    anonymized,
    digest.participants.map((p) => p.alias),
  );
  return JSON.stringify(
    {
      ...digest,
      language: language.value,
      ask: askFor(names, anonymize),
      facts: factsText(counted),
      notable: notableBadges(counted),
    },
    null,
    2,
  );
});

const formatDuration = (seconds: number) => {
  const [value, unit] =
    seconds < 60
      ? [Math.max(5, Math.ceil(seconds / 5) * 5), "second"]
      : [Math.ceil(seconds / 60), "minute"];
  return new Intl.NumberFormat(locale.value, {
    style: "unit",
    unit,
    unitDisplay: "long",
  }).format(value);
};

/**
 * One bar per stage of the on-device run: the download, preparing the model
 * on the device, then each part read and writing the report. Undefined
 * means "no measure", so it animates.
 */
const barValue = computed<number | undefined>(() => {
  const p = progress.value;
  if (running.value !== "local" || !p) return undefined;
  if (p.phase === "download" || p.phase === "prepare") {
    return p.progress > 0 ? p.progress * 100 : undefined;
  }
  if (p.phase === "read") return (p.done / (p.total + 1)) * 100;
  return p.total > 1 ? (p.total / (p.total + 1)) * 100 : undefined;
});

/**
 * The on-device run's stages, named so a model being prepared doesn't read
 * as a download starting over. No download when the model is already here,
 * unless it turns out not to be.
 */
const downloading = ref(false);
const localStages = computed(() => {
  const at = progress.value?.phase ?? "prepare";
  const order = ["download", "prepare", "read"];
  const now = order.indexOf(at === "write" ? "read" : at);
  return order
    .filter((id) => id !== "download" || downloading.value)
    .map((id) => {
      const index = order.indexOf(id);
      return {
        id,
        label: t(`toolsAi.stage_${id}`),
        state: index < now ? "done" : index === now ? "now" : "next",
      };
    });
});
watch(progress, (p) => {
  if (p?.phase === "download") downloading.value = true;
});

const progressText = computed(() => {
  const p = progress.value;
  if (sampleRunning.value) return t("toolsAi.progressSample");
  if (running.value === "cloud") return t("toolsAi.progressCloud");
  if (p?.phase === "download" && p.retry) return t("toolsAi.progressRetry");
  if (p?.phase === "download") {
    const mb = (n: number) => Math.round(n).toLocaleString(locale.value);
    const { loaded, total } = downloadBytes(p);
    return t("toolsAi.progressDownload", {
      done: mb(loaded / 1e6),
      total: mb(total / 1e6),
    });
  }
  if (p?.phase === "prepare") return t("toolsAi.progressPrepare");
  if (p?.phase === "read") {
    return t("toolsAi.progressRead", { part: p.done + 1, total: p.total });
  }
  if (p?.phase === "write" && p.total > 1) return t("toolsAi.progressWrite");
  return t("toolsAi.progressLocal");
});

/**
 * The download in bytes: ours reports them (utils/ai/modelDownload.js);
 * WebLLM's own, should ours give up, only a fraction of the model's size.
 */
function downloadBytes(p: {
  progress: number;
  loaded?: number;
  total?: number;
}) {
  if (p.total) return { loaded: p.loaded ?? 0, total: p.total };
  const total = (localModel.value?.downloadMb ?? 0) * 1e6;
  return { loaded: p.progress * total, total };
}
/** The download's speed over its last 20 seconds, for the time left. */
const downloadRate = rateWindow(20);
function onLocalProgress(p: AiProgress) {
  if (p.phase === "download") {
    if (p.retry) downloadRate.reset();
    else downloadRate.add(performance.now() / 1000, downloadBytes(p).loaded);
  }
  progress.value = p;
}

/**
 * Time left at the rate so far; held back until the rate means something.
 * Only the download's and the reading's: preparing has no rate to go by.
 */
const etaText = computed(() => {
  const p = progress.value;
  if (running.value !== "local" || !p) return "";
  if (p.phase === "download") {
    const left = downloadRate.eta(downloadBytes(p).total);
    return left === null
      ? t("toolsAi.progressEtaPending")
      : t("toolsAi.progressEta", { time: formatDuration(left) });
  }
  if (p.phase === "read") {
    if (p.done === 0) return t("toolsAi.progressEtaPending");
    // The parts left, plus the report, which takes about as long as a part.
    const perPart = p.elapsed / p.done;
    const seconds = perPart * (p.total - p.done + 1);
    return t("toolsAi.progressEta", { time: formatDuration(seconds) });
  }
  return "";
});

/**
 * How far into its stage an on-device run got, 0-100, for when it is
 * abandoned: leaving at 5% of the download is not leaving at 95%.
 */
function phaseProgress(): number | undefined {
  const p = progress.value;
  if (running.value !== "local" || !p) return undefined;
  if (p.phase === "download" || p.phase === "prepare") {
    return Math.round(p.progress * 100);
  }
  if (p.phase === "read") return Math.round((p.done / p.total) * 100);
  return undefined;
}

/** On-device on a phone that may be on mobile data: confirm the download. */
function startLocal() {
  // The sample's on-device readings were made in advance: nothing downloads.
  if (sampleLocalReadings.value) {
    run("local");
    return;
  }
  meteredReason.value = modelDownloaded.value ? null : meteredConnection();
  if (meteredReason.value) {
    dataWarning.value = true;
    analyticsTools.aiDataWarning(meteredReason.value);
  } else {
    run("local");
  }
}

function confirmDownload() {
  dataWarning.value = false;
  run("local");
}

/** No download at all: the anonymized cloud run instead. */
function cloudInstead() {
  dataWarning.value = false;
  run("cloud", "fallback");
}

// Closed without "continue" (cancel, backdrop, Esc): run() hasn't started.
watch(dataWarning, (open) => {
  if (!open && running.value === null) {
    analyticsTools.aiAbandoned("local", "data_warning");
  }
});

/** Set by a run in progress: reports it abandoned when the page goes. */
let leaving: (() => void) | null = null;
let unmounted = false;
onBeforeUnmount(() => {
  // Leaving for another page of the site fires no pagehide.
  unmounted = true;
  leaving?.();
  stopLocalModel();
});

/**
 * In the AI flow over the results, a question picked there is sent to the
 * cloud AI after a countdown that can be cancelled: the card the question
 * was picked on says it is anonymized and sent (components/ai/AskAiCard.vue).
 * Not a question of their own, which needs typing, nor one that needs to
 * know who "I" is until they said so.
 */
/**
 * A question came with the flow and nothing has been sent or cancelled, nor
 * the question changed or context added.
 */
let autoArmed = false;
/**
 * Set once someone ran the on-device AI in this tab, to the preset they
 * asked: no countdown to the cloud from then on. iOS reloading the page
 * mid-run otherwise sent the chat they had just kept on the device.
 */
const CHOSE_LOCAL_KEY = "ai-chose-local";
function choseLocal() {
  try {
    return sessionStorage.getItem(CHOSE_LOCAL_KEY);
  } catch {
    return null;
  }
}
/** The countdown's seconds left; null when it isn't counting. */
const autoLeft = ref<number | null>(null);
/** The countdown ran out and sent it: the answer comes here, not the choices. */
const autoSent = ref(false);
const autoSending = computed(
  () =>
    autoLeft.value !== null || (autoSent.value && running.value === "cloud"),
);
let autoTimer: ReturnType<typeof setInterval> | undefined;

function canAutoSend() {
  return !(
    !messages.value ||
    insights.value ||
    running.value !== null ||
    !askedQuestion.value ||
    (question.value === "custom" && !mine.value) ||
    askBlocked.value ||
    sampleNeedsOwnChat.value ||
    proLocked.value ||
    cloudSpent.value
  );
}

function maybeAutoSend() {
  if (!autoArmed || !canAutoSend()) return;
  autoArmed = false;
  if (questionFirst.on.value) {
    // No countdown there: the button said what is sent, and was tapped.
    autoSent.value = true;
    void run("cloud").finally(() => (autoSent.value = false));
    return;
  }
  autoLeft.value = AI_SEND_SECONDS;
  autoTimer = setInterval(() => {
    autoLeft.value = (autoLeft.value ?? 1) - 1;
    if (autoLeft.value > 0) return;
    clearInterval(autoTimer);
    autoLeft.value = null;
    // A saved reading may have come up meanwhile: nothing to send then.
    if (!canAutoSend()) return;
    autoSent.value = true;
    void run("cloud").finally(() => {
      // Only this run: a retry or the fallback shows with the choices.
      autoSent.value = false;
    });
  }, 1000);
}
// Who "I" is, picked: now the question can go.
watch(me, () => {
  // "Question first" sends what was tapped, once its readings are looked up.
  if (!questionFirst.on.value) maybeAutoSend();
});
// A reading on screen, e.g. a saved one restored: no countdown over it.
watch(insights, (shown) => {
  if (shown && autoLeft.value !== null) {
    clearInterval(autoTimer);
    autoLeft.value = null;
  }
});
// Another question, or context added: they're asking themselves now, with
// the button. Synchronous, so setting the flow's own question doesn't count.
watch(
  [question, askOpen, background],
  () => {
    autoArmed = false;
  },
  { flush: "sync" },
);

function cancelAutoSend() {
  analyticsTools.aiCancelled(
    question.value ?? "none",
    source,
    autoLeft.value ?? 0,
  );
  clearInterval(autoTimer);
  autoLeft.value = null;
}
onBeforeUnmount(() => clearInterval(autoTimer));

const whoAreYou = useWhoAreYou();
/** The chat "Which one are you?" was asked for on this page. */
let meAskedFor: unknown = null;

/** `via` "fallback": the cloud, offered when the on-device AI couldn't. */
async function run(mode: Mode, via?: "fallback") {
  if (!messages.value) return;
  // A Pro question has no free preview and no on-device reading.
  if (proQuestion.value && (mode === "local" || proLocked.value)) return;
  if (mode === "cloud" && isSample.value) await sampleLookup;
  if (mode === "cloud" && sampleReadings.value) return showSampleReading(via);
  if (mode === "local" && isSample.value) await sampleLocalLookup;
  if (mode === "local" && sampleLocalReadings.value) {
    return showSampleReading(via, "local");
  }
  if (mode === "cloud" && !isSubscriptionValid.value && showKeptPreview()) {
    return;
  }
  if (mode === "cloud" && freeBlocked.value) return;
  // Still in the click: Firefox asks the visitor, and only then.
  if (mode === "local") {
    keepModelCached();
    try {
      sessionStorage.setItem(CHOSE_LOCAL_KEY, askedPreset.value ?? "");
    } catch {
      // Storage blocked: the crash marker is blocked with it.
    }
  }
  // "Which one are you?" before the reading, once per chat, so it talks to
  // them and the next steps are theirs: unless the saved chat knows, or it
  // was just asked after the upload.
  if (
    !me.value &&
    !isSample.value &&
    meAskedFor !== messages.value &&
    !whoAreYou.asked(peopleOf(messages.value).people)
  ) {
    meAskedFor = messages.value;
    const chat = messages.value;
    const picked = await whoAreYou.ask({
      ...peopleOf(chat),
      chatId: savedId.value,
      surface: "tool_ai",
    });
    if (messages.value !== chat) return;
    if (picked) me.value = picked;
  }
  running.value = mode;
  // On-device starts with the download, or with preparing a model that is
  // already here: the stage shows before WebLLM's first report.
  downloading.value = mode === "local" && !modelDownloaded.value;
  downloadRate.reset();
  progress.value =
    mode === "local"
      ? {
          phase: downloading.value ? "download" : "prepare",
          progress: 0,
          elapsed: 0,
        }
      : null;
  errorKey.value = null;
  errorMode.value = null;
  localCrashed.value = false;
  const preview = mode === "cloud" && !isSubscriptionValid.value;
  const trackedMode = preview ? "preview" : mode;
  const startedAt = performance.now();
  const from = via ?? source;
  analyticsTools.aiStarted(
    trackedMode,
    question.value ?? "none",
    from,
    !!background.value.trim(),
  );
  // download, prepare, read or write: where an on-device run is
  const phase = () =>
    mode === "cloud" ? "cloud" : (progress.value?.phase ?? "download");
  // Leaving mid-run used to vanish from the funnel: started, never finished.
  const onLeave = () =>
    analyticsTools.aiAbandoned(
      trackedMode,
      phase(),
      performance.now() - startedAt,
      phaseProgress(),
    );
  window.addEventListener("pagehide", onLeave);
  leaving = onLeave;
  // Keep the screen on: a phone that dims and locks pauses the on-device AI.
  const wakeLock = await (navigator as any).wakeLock
    ?.request("screen")
    .catch(() => null);
  // On a phone the button sits near the bottom edge; bring the progress up.
  nextTick(() =>
    find(".ai-progress")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    }),
  );

  try {
    const {
      digest,
      names,
      anonymize,
      messages: anonymized,
      sources,
      counts,
    } = buildDigest(
      messages.value,
      preview
        ? PREVIEW_TRANSCRIPT_CHARS
        : mode === "cloud"
          ? CLOUD_TRANSCRIPT_CHARS
          : localTranscriptChars(localModel.value!),
      // The cloud's reading cites messages by these IDs.
      { ids: mode === "cloud" },
    );
    const counted =
      mode === "cloud"
        ? readingFacts(
            anonymized,
            digest.participants.map((p) => p.alias),
          )
        : null;
    const ask = askFor(names, anonymize);
    // shortcut: only the cloud builds on earlier findings; the on-device
    // model's small context has no room for them. Upgrade with its budget.
    const localAsk = ask && { ...ask, known: undefined };
    sentKnown = mode === "cloud" ? restoreNames(ask?.known ?? [], names) : [];
    let result: ChatInsights;
    let read = countLines(digest.transcript);
    let parts = 1;
    if (mode === "cloud") {
      const cloud = await analyzeInCloud(
        useNuxtApp().$functions,
        preview ? null : cloudCredentials(),
        digest,
        language.value,
        ask,
        factsText(counted),
        notableBadges(counted),
      );
      // "A" for "Person A" in a summing-up sentence, "question first" only.
      const inFull = <T,>(said: T): T =>
        questionFirst.on.value
          ? fullPlaceholders(said, names, language.value)
          : said;
      result = inFull(cloud.insights);
      if (cloud.allowance) allowance.value = cloud.allowance;
      // Locked cards' titles name people too.
      locked.value = cloud.locked && restoreNames(inFull(cloud.locked), names);
    } else {
      const local = await analyzeLocally(
        localModel.value!,
        digest,
        onDeviceLanguage(language.value) as AiLanguage,
        onLocalProgress,
        // The preset picks which counts and excerpt answer it.
        localAsk && { ...localAsk, preset: askedPreset.value },
        anonymized,
        // So the reading's numbers match the results page's.
        counts,
      );
      result = local.insights;
      locked.value = null;
      read = local.parts.reduce((sum, part) => sum + countLines(part), 0);
      parts = local.parts.length;
    }
    if (mode === "local") {
      modelDownloaded.value = true;
      // It works here after all: stop steering this browser away from it.
      forgetLocalAiFailure();
    }
    reportQuestion.value = askedQuestion.value;
    reportAsked.value = {
      preset: askedPreset.value,
      // Told who the reader is, the AI wrote to them as "you".
      toReader: !!ask?.me,
    };
    reportLanguage.value =
      mode === "cloud"
        ? language.value
        : (onDeviceLanguage(language.value) as AiLanguage);
    // The real messages behind the IDs that were sent; the rest is dropped.
    quotes.value =
      mode === "cloud"
        ? readingQuotes(result, sentIds(digest.transcript), sources)
        : null;
    moments.value =
      mode === "cloud"
        ? momentMessages(result, sentIds(digest.transcript), sources)
        : null;
    facts.value = namedFacts(counted, names);
    insights.value = tidyInsights(restoreNames(result, names));
    freshInsights.value = insights.value;
    // The share picture is drawn from the cloud's own words, before the
    // names went back in: kept beside the reading it belongs to.
    imageCard.value =
      mode === "cloud" && !locked.value ? imageCardFor(result) : null;
    coverage.value = {
      total: digest.totalMessages,
      from: digest.firstDate,
      to: digest.lastDate,
      read,
      parts,
    };
    ranOn.value = mode;
    markMineAnswered();
    if (preview) questionFirst.countFree();
    saveReport();
    // Already counted as abandoned; the report is kept for coming back.
    if (unmounted) return;
    analyticsTools.aiFinished(trackedMode, performance.now() - startedAt, from);
    // Their own reading, after opening one someone sent them
    const sentQuestion = takeSentOpened();
    if (sentQuestion)
      analyticsTools.aiShareConverted(trackedMode, sentQuestion);
    await nextTick();
    showWhereNext();
  } catch (err: any) {
    upgrading = false;
    const message = String(err?.message ?? "unknown");
    // The page went mid-run and stopped the model: abandoned, not failed.
    if (unmounted || message === "stopped") return;
    // Callable errors carry the function's message; everything else is ours.
    const known = [
      "not_subscribed",
      "daily_limit",
      "preview_used",
      "preview_cap",
      "local_invalid",
      "no_messages",
    ];
    const code = callableErrorCode(message);
    errorKey.value = known.includes(code)
      ? code
      : mode === "local"
        ? localErrorKey(message)
        : mode;
    errorMode.value = mode;
    if (mode === "local" && code !== "no_messages") {
      reportLocalFailure(
        message,
        localModel.value?.id,
        phase(),
        err?.finish ? { finish: err.finish, chars: err.chars } : undefined,
      );
      // An answer that wasn't valid says nothing about the device.
      if (errorKey.value !== "local_invalid") {
        rememberLocalAiFailure({
          reason: errorKey.value,
          model: localModel.value?.id,
          phase: phase(),
        });
      }
      // Out of GPU memory on the 2B model: "try again" runs the 1B one.
      const smaller =
        errorKey.value === "local_memory" && localModel.value
          ? smallerModel(localModel.value)
          : null;
      if (smaller) localModel.value = smaller;
      // Failed after the download: trying again must not warn of another one.
      if (localModel.value) {
        void isModelDownloaded(localModel.value).then((cached) => {
          modelDownloaded.value = cached;
        });
      }
    }
    // The function has no free one left today, whatever this device counted.
    if (code === "preview_used" || code === "preview_cap") {
      questionFirst.countFree(0);
    }
    if (code === "daily_limit") {
      allowance.value = { remaining: 0, limit: allowance.value?.limit ?? 10 };
    }
    analyticsTools.error("ai", `${mode}:${message}`);
    analyticsTools.aiFailed(trackedMode, message, phase());
  } finally {
    leaving = null;
    window.removeEventListener("pagehide", onLeave);
    wakeLock?.release().catch(() => {});
    running.value = null;
  }
}

/**
 * The sample chat's reading for the question asked, made in advance: shown
 * after a wait like the real one, without asking the cloud, so trying it
 * costs nothing and leaves the visitor's free preview for their own chat.
 * It is the full reading, the clearest way to show what one holds.
 *
 * Private mode's the same way ("local"): what its model on this kind of
 * device wrote about the sample, so trying it needs no download.
 */
async function showSampleReading(via?: "fallback", mode: Mode = "cloud") {
  const chat = messages.value;
  const readings =
    mode === "cloud" ? sampleReadings.value : sampleLocalReadings.value;
  const key = sampleReadingKey(question.value, me.value);
  const reading = key ? readings?.readings[key] : undefined;
  if (!chat || !readings || !reading) return;
  running.value = mode;
  sampleRunning.value = true;
  progress.value = null;
  errorKey.value = null;
  errorMode.value = null;
  const from = via ?? source;
  const startedAt = performance.now();
  // "sample" has always meant the cloud's; private mode's are their own
  const tracked = mode === "cloud" ? "sample" : "sample_local";
  analyticsTools.aiStarted(tracked, question.value ?? "none", from, false);
  nextTick(() =>
    find(".ai-progress")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    }),
  );
  await new Promise((resolve) => setTimeout(resolve, SAMPLE_READING_MS));
  running.value = null;
  sampleRunning.value = false;
  if (unmounted || messages.value !== chat) return;
  const {
    digest,
    names,
    messages: anonymized,
    sources,
  } = buildDigest(chat, CLOUD_TRANSCRIPT_CHARS, { ids: mode === "cloud" });
  reportQuestion.value = askedQuestion.value;
  reportAsked.value = {
    preset: askedQuestion.value ? question.value : null,
    // The sample's readings that need a "me" were written to that side
    toReader: !!presets.value.find((p) => p.id === question.value)?.needsMe,
  };
  reportLanguage.value = (
    mode === "cloud"
      ? sampleLanguage(language.value)
      : onDeviceLanguage(language.value)
  ) as AiLanguage;
  insights.value = tidyInsights(structuredClone(reading));
  freshInsights.value = insights.value;
  imageCard.value = null;
  // What the on-device model read: its own few parts, not the cloud's sample
  const read = readings.coverage?.[key!];
  coverage.value = {
    total: digest.totalMessages,
    from: digest.firstDate,
    to: digest.lastDate,
    read: read?.read ?? countLines(digest.transcript),
    parts: read?.parts ?? 1,
  };
  ranOn.value = mode;
  locked.value = null;
  // As on a real run: the cloud's reading cites messages of this chat, and
  // its badges draw this chat's numbers.
  quotes.value =
    mode === "cloud"
      ? readingQuotes(reading, sentIds(digest.transcript), sources)
      : null;
  moments.value =
    mode === "cloud"
      ? momentMessages(reading, sentIds(digest.transcript), sources)
      : null;
  facts.value =
    mode === "cloud"
      ? namedFacts(
          readingFacts(
            anonymized,
            digest.participants.map((p) => p.alias),
          ),
          names,
        )
      : null;
  markMineAnswered();
  saveReport();
  analyticsTools.aiFinished(tracked, performance.now() - startedAt, from);
  await nextTick();
  showWhereNext();
}

/**
 * The sample in the other mode: its reading of the same question, made in
 * advance, so the cloud's and private mode's sit a tap apart.
 */
function compareSample(mode: Mode) {
  analyticsTools.ctaClick("ai_sample", `compare_${mode}`);
  insights.value = null;
  if (mode === "local") privateOpen.value = true;
  void nextTick(() => run(mode));
}

/** From the top of the sample's reading to the "your turn" below it. */
function tryOwnChat() {
  analyticsTools.ctaClick("ai_sample", "scroll_to_dropzone");
  find("#sample-yours")?.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
}

const dropzone = ref<{
  chooseFile: () => void;
  loadSample: () => Promise<void>;
} | null>(null);
/** The file picker straight away: the sample makes way for their chat. */
function chooseOwnChat() {
  analyticsTools.ctaClick("ai_sample", "hero_dropzone");
  if (props.embedded) emit("ownChat");
  else dropzone.value?.chooseFile();
}

/** An example's question, for the chat they pick next. */
function ownChatFor(id: string) {
  question.value = id;
  linkAsked.value = true;
  dropzone.value?.chooseFile();
}

/** Another chat, after a reading of their own. */
function chooseAnother() {
  analyticsTools.ctaClick("ai", "another_chat");
  if (props.embedded) emit("ownChat");
  else dropzone.value?.chooseFile();
}

/** What the local card says instead of its button, if this device can't. */
const unavailableText = computed(() => {
  switch (localUnavailable.value) {
    case null:
      return "";
    case "gpu_device":
      return t("toolsAi.localUnsupportedGpu");
    // A browser with WebGPU whose device can't run it (iOS Safari in the
    // Simulator hands out no adapter): the browser isn't the problem.
    case "no_adapter":
    case "gpu_limits":
      return t("toolsAi.localUnsupportedDevice");
    case "storage":
      return t("toolsAi.localUnsupportedStorage", { gb: downloadGb.value });
    default:
      return t("toolsAi.localUnsupported");
  }
});

/** On-device failed or crashed: offer the cloud right there. */
const offerCloud = computed(
  () =>
    localCrashed.value ||
    (errorMode.value === "local" && errorKey.value !== "no_messages"),
);

/** On a phone or tablet, which a computer may do better than. */
const onHandheld = computed(
  () => offerCloud.value && currentCheckoutDevice().device !== "desktop",
);
/** This page for a computer: the address alone, nothing of the chat. */
const computerUrl = `${baseUrl}${localePath("/tools/ai-chat-analyzer")}`;
const linkCopied = ref(false);
async function sendToComputer() {
  analyticsTools.ctaClick("ai", "computer_link");
  try {
    if (navigator.share) await navigator.share({ url: computerUrl });
    else {
      await navigator.clipboard.writeText(computerUrl);
      linkCopied.value = true;
    }
  } catch {
    // Share sheet dismissed, or no clipboard: the address is on screen.
  }
}

/**
 * Private mode, the on-device AI, is opt-in: one line under the cloud card,
 * opened by a tap. Shown open while it runs, after it failed or crashed
 * (where it offers the cloud instead), so nothing it says is hidden. Most
 * on-device runs ended in a failed download or a GPU out of memory; the
 * cloud reading works on any phone.
 */
const privateOpen = ref(false);
const privateShown = computed(
  () =>
    privateOpen.value ||
    running.value === "local" ||
    errorMode.value === "local" ||
    localCrashed.value,
);
function togglePrivate() {
  privateOpen.value = !privateShown.value;
  if (privateOpen.value) analyticsTools.ctaClick("ai", "private_mode");
  // A failure stays on screen until something else runs: closed means closed.
  if (!privateOpen.value) {
    if (errorMode.value === "local") errorMode.value = null;
    localCrashed.value = false;
  }
}
/** What private mode costs, on its line: the download, if any is left. */
const privateSummary = computed(() =>
  localUnavailable.value
    ? t("toolsAi.privateUnavailable")
    : sampleLocalReadings.value
      ? t("toolsAi.privateSample")
      : modelDownloaded.value
        ? t("toolsAi.privateDownloaded")
        : t("toolsAi.privateDownload", { gb: downloadGb.value }),
);

/**
 * The anonymized cloud AI comes first, for everyone: subscribers get the full
 * report, everyone else the free preview. On-device only runs when picked:
 * far fewer of its runs finish than the preview's.
 */
const modes = computed(() =>
  allModes.value.filter((mode) => !(proQuestion.value && mode.id === "local")),
);
const allModes = computed(() => [
  {
    id: "cloud" as Mode,
    icon: "mdi-cloud-outline",
    color: "#818cf8",
    title: t("toolsAi.cloudTitle"),
    tag: proLocked.value
      ? t("toolsAi.proOnlyTag")
      : isSubscriptionValid.value
        ? t("toolsAi.cloudTag")
        : t("toolsAi.cloudTagPreview"),
    pros: [
      t("toolsAi.cloudPro1"),
      t("toolsAi.cloudPro2"),
      t("toolsAi.cloudPro3"),
      // The preview reads a quarter of what the full report does.
      isSubscriptionValid.value || proLocked.value
        ? t("toolsAi.cloudPro4")
        : t("toolsAi.cloudPro4Preview"),
    ],
    cons: [
      // A long chat: the preview reads a sample of it, the full reading more.
      ...(!isSubscriptionValid.value &&
      !proLocked.value &&
      (previewDigest.value?.chars ?? 0) > PREVIEW_TRANSCRIPT_CHARS
        ? [
            previewDigest.value!.chars > CLOUD_TRANSCRIPT_CHARS
              ? t("toolsAi.previewPartialLong")
              : t("toolsAi.previewPartial"),
          ]
        : []),
      ...(isSubscriptionValid.value || proLocked.value
        ? []
        : [t("toolsAi.cloudCon2")]),
      t(
        questionFirst.on.value ? "questionFirst.cloudCon" : "toolsAi.cloudCon1",
      ),
    ],
    crashed: "",
    offerCloud: false,
    button: sampleReadings.value
      ? t("toolsAi.sampleButton")
      : proLocked.value
        ? t("toolsAi.proOnlyButton")
        : isSubscriptionValid.value
          ? t("toolsAi.cloudButton")
          : t("toolsAi.cloudPreviewButton"),
    unavailable: "",
  },
  {
    id: "local" as Mode,
    icon: "mdi-cellphone-lock",
    color: "#21a68d",
    title: t("toolsAi.localTitle"),
    tag: t("toolsAi.localTag"),
    pros: [
      t("toolsAi.localPro1"),
      t("toolsAi.localPro2"),
      t("toolsAi.localPro3"),
      ...(modelDownloaded.value ? [t("toolsAi.localDownloaded")] : []),
    ],
    cons: [
      // The small model writes six languages; elsewhere it reads in English
      // (onDeviceLanguage), never in the cloud instead. Said before the
      // download, not after.
      ...(onDeviceLanguage(language.value) === language.value
        ? []
        : [t("toolsAi.privateEnglish")]),
      ...(modelDownloaded.value
        ? []
        : [t("toolsAi.localCon1", { gb: downloadGb.value })]),
      t("toolsAi.localCon2"),
      t("toolsAi.localCon3"),
    ],
    button: offerCloud.value
      ? t("toolsAi.localRetry")
      : t("toolsAi.localButton"),
    unavailable: unavailableText.value,
    crashed: localCrashed.value ? t("toolsAi.localCrashed") : "",
    offerCloud: offerCloud.value,
  },
]);

/** The cloud's "not today" answers, as the function throws them. */
const CLOUD_LIMITS = [
  "preview_used",
  "preview_cap",
  "daily_limit",
  "not_subscribed",
];

/**
 * Why the cloud won't run this one now, in words: this visitor's
 * free previews used up, everyone's, today's analyses used up, or the
 * subscription not verified. Shown with the on-device AI as the way on, not
 * as a dead end.
 */
const cloudFallback = computed<string | null>(() => {
  if (
    errorMode.value === "cloud" &&
    CLOUD_LIMITS.includes(errorKey.value ?? "")
  ) {
    return t(`toolsAi.error_${errorKey.value}`);
  }
  if (freeBlocked.value) {
    return questionFirst.free.value === "pro"
      ? questionFirst.freeNote.value
      : t("toolsAi.error_preview_used");
  }
  if (cloudSpent.value) return t("toolsAi.cloudAllowanceOut");
  return null;
});

const exportSteps = computed(() => [
  { title: t("toolsAi.step1Title"), text: t("toolsAi.step1Text") },
  { title: t("toolsAi.step2Title"), text: t("toolsAi.step2Text") },
  { title: t("toolsAi.step3Title"), text: t("toolsAi.step3Text") },
]);

const faqItems = computed(() =>
  [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
    q: t(`toolsAi.faq${n}Q`),
    a: t(`toolsAi.faq${n}A`),
  })),
);

useToolSchema({
  faqItems,
  app: {
    nameKey: "toolsAi.seoTitle",
    descriptionKey: "toolsAi.seoDescription",
  },
});
</script>

<style scoped lang="scss">
// In the results' tab the results' own section has the padding already.
.landing-page--inline :deep(.landing-section) {
  padding: 1.5rem 0 2rem;
}

// One column: the cloud card is the way, the device card the alternative.
.choose {
  display: flex;
  margin-top: 1.75rem;
  flex-direction: column;

  // Asked from a link: answer it first, change it after
  &--asked {
    .mode-grid {
      order: 1;
    }

    // The question, then the button that answers it, on one phone screen;
    // what the cloud does and doesn't comes after, not between them
    .mode-card--featured {
      scroll-margin-top: 5rem;

      .mode-card__asked,
      .mode-card__head {
        order: -1;
      }

      .mode-card__list {
        order: 1;
      }
    }

    .ask-toggle {
      order: 2;
      margin-top: 1.25rem;
    }

    .ask {
      order: 3;
      margin: 1rem 0 0;
    }

    .sent-preview {
      order: 4;
    }
  }
}

.ask-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
  text-align: start;
  background: #fff;
  border: 1px solid rgba(29, 29, 31, 0.12);
  border-radius: 16px;
  padding: 0.9rem 1.1rem;
  font-weight: 600;
  color: #1d1d1f;

  &:hover,
  &[aria-expanded="true"] {
    border-color: rgba(33, 166, 141, 0.5);
  }
}

.mode-grid {
  display: grid;
  gap: 1.25rem;
  text-align: start;
}

.mode-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: #fff;
  border-radius: 20px;
  padding: clamp(1.4rem, 3vw, 2rem);
  box-shadow: 0 4px 22px rgba(0, 0, 0, 0.06);
  border: 2px solid transparent;

  &--featured {
    border-color: rgba(129, 140, 248, 0.5);
  }

  // The question being answered, above the card that answers it
  &__asked {
    display: grid;
    gap: 0.3rem;
    margin: 0;
    padding-bottom: 1rem;
    border-bottom: 1px solid rgba(29, 29, 31, 0.08);
    font-size: 1.2rem;
    font-weight: 700;
    color: #1d1d1f;

    .mono-label {
      font-size: 0.72rem;
      font-weight: 600;
      color: #21a68d;
    }
  }

  &--alt {
    box-shadow: none;
    border: 1px solid rgba(29, 29, 31, 0.12);
    gap: 0.8rem;

    .mode-card__title {
      font-size: 1.1rem;
    }

    .mode-card__list li {
      font-size: 0.92rem;
    }
  }

  &__head {
    display: flex;
    gap: 0.8rem;
    align-items: center;
  }

  &__title {
    font-size: 1.25rem;
    font-weight: 700;
    color: #1d1d1f;
  }

  &__tag {
    font-size: 0.72rem;
    color: rgba(29, 29, 31, 0.55);
  }

  &__list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 0.55rem;
    flex: 1;

    li {
      display: flex;
      gap: 0.5rem;
      align-items: flex-start;
      color: #1d1d1f;
      line-height: 1.4;
    }
  }

  &__con {
    color: rgba(29, 29, 31, 0.65) !important;
  }

  &__btn {
    background: #1d1d1f;
    color: #fff;
    font-weight: 600;
    border-radius: 100px;
    padding: 0.8rem 1.4rem;

    &:disabled {
      opacity: 0.5;
      cursor: progress;
    }

    &--secondary {
      background: #fff;
      color: #1d1d1f;
      border: 1px solid rgba(29, 29, 31, 0.25);
    }
  }

  &__link {
    align-self: center;
    font-weight: 600;
    color: $c-blue-accent-dark;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  &__allowance {
    font-size: 0.85rem;
    font-weight: 600;
    color: #4f46e5;
  }

  &__note,
  &__fineprint {
    font-size: 0.82rem;
    color: rgba(29, 29, 31, 0.6);
  }

  &__sample {
    font-size: 0.85rem;
    color: #047857;
  }
}

.sent-preview {
  margin-top: 1.5rem;
  text-align: start;

  summary {
    cursor: pointer;
    font-weight: 600;
  }

  pre {
    max-height: 320px;
    overflow: auto;
    background: #f5f5f7;
    border-radius: 12px;
    padding: 1rem;
    font-size: 0.75rem;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
}

.ai-send {
  display: grid;
  gap: 0.75rem;
  width: min(560px, calc(100% - 2rem));
  margin: 2rem auto;
  padding: 1.5rem;
  border-radius: 20px;
  background: #fff;
  border: 1px solid rgba(33, 166, 141, 0.35);
  text-align: center;
}

.ai-send__asked {
  display: grid;
  gap: 0.25rem;
  margin: 0;
  font-weight: 600;
}

.ai-progress {
  margin-top: 1.5rem;
  display: grid;
  gap: 0.5rem;
}

.ai-progress__eta {
  font-size: 0.78rem;
  color: rgba(29, 29, 31, 0.55);
}

.ai-stages {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.72rem;

  &__item {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    color: rgba(29, 29, 31, 0.4);

    &--done {
      color: #21a68d;
    }

    &--now {
      color: #1d1d1f;
      font-weight: 700;
    }
  }
}

.private-mode {
  &__toggle {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
    text-align: start;
    background: #fff;
    border: 1px solid rgba(29, 29, 31, 0.12);
    border-radius: 16px;
    padding: 0.9rem 1.1rem;
    color: #1d1d1f;

    &:hover {
      border-color: rgba(33, 166, 141, 0.5);
    }

    &[aria-expanded="true"] {
      border-color: rgba(33, 166, 141, 0.5);
    }
  }

  &__label {
    flex: 1;
    display: flex;
    flex-wrap: wrap;
    column-gap: 0.4rem;
    font-size: 0.95rem;
    line-height: 1.4;

    span {
      color: rgba(29, 29, 31, 0.7);
    }
  }

  &__chevron {
    transition: transform 0.2s ease;

    &--open {
      transform: rotate(180deg);
    }
  }
}

.mode-card__fallback {
  display: grid;
  gap: 0.5rem;
}

.mode-card__computer {
  display: grid;
  gap: 0.5rem;
  margin-top: 0.75rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(29, 29, 31, 0.12);
}

.data-dialog {
  background: #fff;
  border-radius: 20px;
  padding: 1.8rem;
  display: grid;
  gap: 0.8rem;
  color: #1d1d1f;

  h3 {
    font-size: 1.25rem;
    font-weight: 700;
  }

  p {
    line-height: 1.5;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    margin-top: 0.5rem;
  }

  &__continue {
    padding: 0.8rem 1.4rem;
    border-radius: 100px;
    font-weight: 600;
    color: #1d1d1f;
    border: 1px solid rgba(29, 29, 31, 0.2);

    &:disabled {
      opacity: 0.5;
    }
  }

  &__fineprint {
    font-size: 0.82rem;
    color: rgba(29, 29, 31, 0.6);
  }
}

.ai-fallback {
  display: grid;
  gap: 0.6rem;
  padding: 1rem 1.1rem;
  border-radius: 14px;
  background: #fffbeb;
  color: #1d1d1f;
  line-height: 1.45;

  &__text {
    display: flex;
    gap: 0.4rem;
    align-items: flex-start;
    font-weight: 600;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem 1.2rem;
    align-items: center;
  }
}

.ai-error {
  margin-top: 1rem;
  color: #c53030;
  display: flex;
  gap: 0.4rem;
  align-items: center;
  justify-content: center;
}

.ask {
  text-align: start;
  background: #fff;
  border-radius: 20px;
  padding: clamp(1.2rem, 3vw, 1.6rem);
  margin-bottom: 1.25rem;
  box-shadow: 0 4px 22px rgba(0, 0, 0, 0.06);
  display: grid;
  gap: 1rem;

  &__title {
    font-size: 1.1rem;
    font-weight: 700;
    color: #1d1d1f;
  }

  &__group {
    display: grid;
    gap: 0.5rem;
  }

  &__label {
    font-size: 0.9rem;
    color: rgba(29, 29, 31, 0.7);
  }

  &__chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  &__input {
    width: 100%;
    border: 1px solid rgba(29, 29, 31, 0.2);
    border-radius: 12px;
    padding: 0.7rem 0.9rem;
    font: inherit;
    color: #1d1d1f;
    background: #fff;
  }

  &__hint {
    font-size: 0.85rem;
    color: #b45309;
  }

  &__note {
    font-size: 0.82rem;
    color: rgba(29, 29, 31, 0.6);
  }
}

.chip {
  border: 1px solid rgba(29, 29, 31, 0.18);
  border-radius: 100px;
  padding: 0.45rem 0.9rem;
  font-size: 0.9rem;
  color: #1d1d1f;
  background: #fff;
  overflow-wrap: anywhere;

  &--on {
    background: #1d1d1f;
    border-color: #1d1d1f;
    color: #fff;
  }
}

.report-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
}

.report-wrap {
  text-align: start;
  margin-top: 1.75rem;
  display: grid;
  gap: 1.5rem;
}

.sample-yours {
  display: grid;
  gap: 0.8rem;
  justify-items: start;
  padding: 1.4rem 1.3rem;
  border-radius: 18px;
  background: #1d1d1f;
  color: #fff;
  line-height: 1.5;

  &__title {
    font-size: 1.25rem;
    font-weight: 700;
  }

  .mode-card__btn {
    background: #21a68d;
  }

  .mode-card__link {
    color: #9ee6d6;
  }
}

.sample-note {
  display: grid;
  gap: 0.8rem;
  justify-items: center;
  text-align: center;
  padding: 1rem 1.1rem;
  border-radius: 14px;
  background: #ecfdf5;
  color: #1d1d1f;
  line-height: 1.5;
}
</style>
