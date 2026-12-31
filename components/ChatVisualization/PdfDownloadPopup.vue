<!-- eslint-disable vue/no-v-html -->
<template>
  <div
    class="wa-scope rounded-token-lg border border-solid border-[rgba(29,29,31,0.08)] bg-wa-surface-white p-6 text-center shadow-card md:p-8"
  >
    <!-- Court: what the document contains on the left, the file it will be
         made from and the button on the right. -->
    <div
      :class="
        court &&
        !scriptGap &&
        'grid gap-8 text-left md:grid-cols-[1.15fr_1fr] md:items-start'
      "
    >
      <div>
        <h2
          class="m-0 text-2xl font-bold text-wa-ink md:text-3xl"
          v-html="$t('downloadPDF')"
        ></h2>

        <!-- The PDF's fonts have no letters for this chat's language: the
             preview looks right (it uses the device's fonts), the PDF would
             print the messages blank. Said instead of selling it, with the
             buttons and prices below left out. See utils/pdf/scriptGap.js. -->
        <div
          v-if="scriptGap"
          class="mx-auto mt-6 max-w-[560px] rounded-token bg-[rgba(217,119,6,0.08)] p-5 text-start text-sm leading-relaxed text-wa-ink"
          role="status"
          data-pdf-script-guard
        >
          <p class="m-0 text-base font-bold">{{ $t("pdfScript.title") }}</p>
          <p v-if="scriptGapLanguages" class="m-0 mt-1 text-wa-ink-muted">
            {{ $t("pdfScript.languages", { languages: scriptGapLanguages }) }}
          </p>
          <p class="m-0 mt-3">{{ $t("pdfScript.body") }}</p>
          <p v-if="!court && !chatView" class="m-0 mt-3">
            {{ $t("pdfScript.imageHint", { button: $t("downloadResults") }) }}
          </p>
        </div>

        <p
          v-if="court && !scriptGap"
          class="m-0 mt-2 text-sm leading-relaxed text-wa-ink-muted"
        >
          {{ $t("pdfStyleCourtHint") }}
        </p>

        <!-- The styled chat PDF has its live preview right above, so the
             example pages would only distract there. -->
        <img
          v-if="!court && !chatView && !scriptGap"
          :src="pdfExampleImage"
          alt=""
          class="mx-auto mt-6 w-full max-w-[560px] rounded-token border border-solid border-[rgba(29,29,31,0.08)]"
          loading="lazy"
        />
        <!-- The analyzer downloads the chat PDF in its default look; the
             tool is where it is designed. The chat goes along in memory. -->
        <p
          v-if="!court && !chatView && !scriptGap"
          class="m-0 mt-4 text-sm text-wa-ink-muted"
          data-pdf-customize
        >
          {{ $t("pdfCustomizeTitle") }}
          <NuxtLink
            :to="localePath('/tools/whatsapp-to-pdf')"
            class="font-semibold text-wa-accent no-underline hover:underline"
            @click="handOverToTool"
          >
            {{ $t("pdfCustomizeLink") }}
          </NuxtLink>
        </p>
        <!-- The example image shows the visual style, so the court style gets its
         own summary instead of a misleading preview. -->
        <ul
          v-else-if="court && !scriptGap"
          class="m-0 mt-6 list-none space-y-3 p-0 text-sm text-wa-ink"
        >
          <li
            v-for="feature in courtFeatures"
            :key="feature"
            class="flex items-start gap-3"
          >
            <span
              class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[rgba(33,166,141,0.12)] text-xs font-bold text-wa-accent"
              aria-hidden="true"
              >✓</span
            >
            <span>{{ feature }}</span>
          </li>
        </ul>
      </div>

      <div v-if="!scriptGap">
        <!-- The file the transcript is made from, as its cover page will state it. -->
        <dl
          v-if="court"
          class="m-0 rounded-token border border-solid border-[rgba(29,29,31,0.1)] bg-[#fafafa] p-5 font-mono text-xs leading-relaxed text-wa-ink"
        >
          <dt class="sr-only">File</dt>
          <dd class="m-0 break-all font-sans text-base font-semibold">
            {{ source?.name || "WhatsApp chat" }}
          </dd>
          <dt class="sr-only">Contents</dt>
          <dd class="m-0 mt-1 text-wa-ink-muted">
            <template v-for="(part, index) in fileSummary" :key="part">
              <span v-if="index"> · </span>
              <span class="whitespace-nowrap">{{ part }}</span>
            </template>
          </dd>
          <template v-if="source?.sha256">
            <dt
              class="mt-4 font-sans text-[0.7rem] font-semibold uppercase tracking-wider text-wa-ink-faint"
            >
              SHA-256
            </dt>
            <dd v-for="line in sourceHashLines" :key="line" class="m-0">
              {{ line }}
            </dd>
          </template>
          <template v-if="media.total">
            <dt class="sr-only">Media</dt>
            <dd class="m-0 mt-4 font-sans text-sm text-wa-ink">
              {{ $t("pdfMediaIncluded", media) }}
            </dd>
          </template>
        </dl>
        <!-- Before anyone pays: names with letters no PDF font has. -->
        <p
          v-if="printedNamesList"
          class="m-0 mt-4 text-sm text-wa-ink-muted"
          data-pdf-printed-names
        >
          {{ $t("pdfScript.names", { names: printedNamesList }) }}
        </p>
        <!-- Before anyone pays: a chat exported without media gives a PDF
             that can list its photos but not show them. -->
        <p
          v-if="court && media.found < media.total"
          class="m-0 mt-3 rounded-token bg-[rgba(217,119,6,0.08)] p-4 text-left text-sm leading-relaxed text-wa-ink"
        >
          {{ $t("pdfMediaMissing", { missing: media.total - media.found }) }}
        </p>

        <!-- Voice messages as text (Pro): offered wherever the chat has
             voice messages with their audio, with its own progress, as it
             can take minutes. See utils/transcribe/voiceTranscripts.ts. -->
        <section
          v-if="!court && voiceMessageCount"
          class="voice-card mx-auto mt-6 max-w-[560px] text-left"
          data-voice-transcripts
        >
          <div class="flex items-start gap-3">
            <span class="voice-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor">
                <path
                  d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z"
                />
              </svg>
            </span>
            <div class="min-w-0 flex-1">
              <h3 class="m-0 text-base font-bold text-wa-ink">
                {{ $t("voiceTranscript.title") }}
                <span class="voice-card__pro">{{
                  $t("pdfTool.design.pro")
                }}</span>
              </h3>
              <p class="m-0 mt-1 text-sm leading-relaxed text-wa-ink-muted">
                {{ $t("voiceTranscript.count", { count: voiceMessageCount }) }}
                {{ $t("voiceTranscript.description") }}
              </p>

              <!-- Working: the model's download, then message by message. -->
              <div
                v-if="voiceRun"
                class="mt-3"
                role="status"
                aria-live="polite"
                data-voice-progress
              >
                <p class="m-0 text-sm text-wa-ink">{{ voiceStatusText }}</p>
                <div
                  class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[rgba(29,29,31,0.08)]"
                  role="progressbar"
                  :aria-valuenow="Math.round(voiceRun.percent)"
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <div
                    class="h-full rounded-full bg-wa-accent transition-all"
                    :style="{ width: voiceRun.percent + '%' }"
                  ></div>
                </div>
                <p class="m-0 mt-2 text-xs text-wa-ink-faint">
                  {{ $t("voiceTranscript.keepOpen") }}
                </p>
                <UiButton
                  variant="secondary"
                  size="sm"
                  class="mt-3"
                  data-voice-stop
                  @click="stopVoice"
                >
                  {{ $t("voiceTranscript.stop") }}
                </UiButton>
              </div>

              <!-- The chat without its audio (restored after a page load
                   from a copy without media): nothing to transcribe yet. -->
              <p
                v-else-if="!voiceNotes.length"
                class="m-0 mt-3 text-sm text-wa-ink"
                data-voice-needs-media
              >
                {{ $t("voiceTranscript.needsMedia") }}
              </p>

              <template v-else>
                <p
                  v-if="voiceTranscribedCount"
                  class="m-0 mt-3 text-sm font-semibold text-wa-accent"
                  data-voice-done
                >
                  ✓
                  {{
                    $t("voiceTranscript.done", {
                      count: voiceTranscribedCount,
                      total: voiceNotes.length,
                    })
                  }}
                </p>
                <p
                  v-if="voiceResult && voiceResult.failed"
                  class="m-0 mt-1 text-xs text-wa-ink-muted"
                >
                  {{
                    $t("voiceTranscript.failed", { count: voiceResult.failed })
                  }}
                </p>
                <p v-if="voiceError" class="m-0 mt-2 text-sm text-[#b42318]">
                  {{ $t("voiceTranscript.error") }}
                </p>

                <p
                  v-if="voicePending && !voiceModelDownloaded"
                  class="m-0 mt-2 text-xs text-wa-ink-faint"
                >
                  {{
                    $t("voiceTranscript.downloadNote", {
                      size: voiceDownloadMb,
                    })
                  }}
                </p>

                <!-- With Pro, the model stays on offer once all are done:
                     "more accurate" writes them out again. -->
                <div
                  v-if="voicePending || hasFullAccess"
                  class="mt-3 flex flex-wrap items-center gap-3"
                >
                  <label
                    v-if="hasFullAccess && voicePending"
                    class="voice-card__field flex items-center gap-2 text-sm text-wa-ink-muted"
                  >
                    {{ $t("voiceTranscript.language") }}
                    <select
                      v-model="voiceLanguage"
                      class="voice-card__select"
                      name="voice-language"
                    >
                      <option
                        v-for="option in voiceLanguages"
                        :key="option.value"
                        :value="option.value"
                      >
                        {{ option.label }}
                      </option>
                    </select>
                  </label>
                  <label
                    v-if="hasFullAccess"
                    class="voice-card__field flex items-center gap-2 text-sm text-wa-ink-muted"
                  >
                    {{ $t("voiceTranscript.model") }}
                    <select
                      v-model="voiceModelChoice"
                      class="voice-card__select"
                      name="voice-model"
                      :disabled="busy"
                    >
                      <option
                        v-for="option in voiceModels"
                        :key="option.value"
                        :value="option.value"
                      >
                        {{ option.label }}
                      </option>
                    </select>
                  </label>
                  <UiButton
                    v-if="hasFullAccess && voicePending"
                    size="sm"
                    :disabled="busy"
                    data-voice-start
                    @click="transcribeVoice"
                  >
                    {{ $t("voiceTranscript.start", { count: voicePending }) }}
                  </UiButton>
                  <UiButton
                    v-else-if="!hasFullAccess"
                    size="sm"
                    variant="secondary"
                    data-voice-unlock
                    @click="unlockVoice"
                  >
                    {{ $t("voiceTranscript.unlock") }}
                  </UiButton>
                </div>
                <p
                  v-if="hasFullAccess && voiceSuggestAccurate"
                  class="m-0 mt-2 text-xs text-wa-ink-muted"
                  data-voice-suggest-accurate
                >
                  {{ $t("voiceTranscript.suggestAccurate") }}
                </p>
              </template>
            </div>
          </div>
        </section>

        <!-- Building the PDF takes a while on a long chat: say which step it
             is on, with a real percentage while the pages are laid out. -->
        <div
          v-show="isLoading"
          class="mx-auto mt-6 max-w-[420px]"
          role="status"
          aria-live="polite"
          data-pdf-status
        >
          <p
            class="m-0 flex items-center justify-center gap-2 text-sm text-wa-ink-muted"
          >
            <span
              v-if="!progress || progress >= 100"
              class="block h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-solid border-[rgba(29,29,31,0.15)] border-t-wa-accent"
              aria-hidden="true"
            ></span>
            <span>{{ statusText }}</span>
          </p>
          <div
            v-show="progress"
            class="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[rgba(29,29,31,0.08)]"
            role="progressbar"
            :aria-valuenow="Math.round(progress)"
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              class="h-full rounded-full bg-wa-accent transition-all"
              :style="{ width: progress + '%' }"
            ></div>
          </div>
          <p class="m-0 mt-2 text-xs text-wa-ink-faint">
            {{ $t("pdfMadeLocally") }}
          </p>
        </div>

        <!-- Download dialog -->
        <div class="mt-6 flex justify-center">
          <UiButton
            v-if="hasFullAccess"
            size="lg"
            aria-haspopup="dialog"
            :loading="job === 'full'"
            :disabled="busy"
            data-pdf-download
            @click="
              showDownloadPopup = true;
              requestFullDownload();
            "
          >
            <span
              v-html="
                saveReady === 'full' ? $t('pdfSaveOpen') : $t('downloadNow')
              "
            ></span>
          </UiButton>
          <UiButton
            v-else
            size="lg"
            class="mt-6"
            aria-haspopup="dialog"
            @click="
              showDownloadPopup = true;
              trackFullPdfInterest('pdf_full_button');
            "
          >
            <IconDownload />
            <span v-html="$t(fullPdfLabel)"></span>
          </UiButton>

          <UiDialog v-model="showDownloadPopup" width="550">
            <div
              class="wa-scope relative overflow-hidden rounded-token-lg bg-white shadow-raised"
            >
              <button
                type="button"
                class="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-lg text-wa-ink-faint hover:bg-[rgba(29,29,31,0.06)] hover:text-wa-ink"
                :aria-label="$t('closeButton')"
                @click="showDownloadPopup = false"
              >
                ✕
              </button>

              <div class="px-7 pb-7 pt-7 text-left">
                <h3
                  class="m-0 pr-8 text-xl font-bold text-wa-ink"
                  v-html="$t('popupTitle')"
                ></h3>
                <p
                  class="m-0 mt-1 text-sm text-wa-ink-muted"
                  v-html="$t('popupSubtitle')"
                ></p>

                <div v-if="isLoading" class="loading my-4" />

                <!-- Download button if subscribed -->
                <UiButton
                  v-if="hasFullAccess"
                  size="lg"
                  class="mt-6"
                  block
                  :loading="job === 'full'"
                  :disabled="busy"
                  @click="requestFullDownload"
                >
                  <span
                    v-html="
                      saveReady === 'full'
                        ? $t('pdfSaveOpen')
                        : $t('downloadNow')
                    "
                  ></span>
                </UiButton>

                <!-- Payment section if the full PDF is not unlocked yet. The
                     subscription comes first: its first month costs less than
                     the one PDF, and it covers every chat. -->
                <template v-else>
                  <div class="plan-option plan-option--featured mt-6">
                    <span class="plan-option__badge">{{
                      $t("bestValue")
                    }}</span>
                    <div class="flex items-baseline justify-between gap-4">
                      <span class="text-sm font-semibold text-wa-ink">
                        {{ $t("subscriptionTitle") }}
                      </span>
                      <span class="whitespace-nowrap text-right">
                        <strong class="text-2xl text-wa-ink">{{
                          introPrice
                        }}</strong>
                        <span class="block text-xs text-wa-ink-faint">
                          {{ $t("popupFirstMonth") }}
                        </span>
                      </span>
                    </div>
                    <p class="m-0 mt-2 text-sm leading-relaxed text-wa-ink">
                      {{ $t("popupSubscriptionPerk") }}
                    </p>
                    <p class="m-0 mt-1 text-xs text-wa-ink-muted">
                      {{
                        $t("popupSubscriptionTerms", {
                          price: subscriptionPrice,
                        })
                      }}
                    </p>
                    <!-- Straight to Stripe, like the one-time payment: one tap,
                         not a detour through /subscribe. -->
                    <UiButton
                      size="lg"
                      class="mt-4"
                      block
                      data-pdf-subscribe
                      :loading="isSubscriptionLoading"
                      @click="paySubscriptionStripe"
                    >
                      {{ $t("chooseSubscription") }}
                    </UiButton>
                    <PurchaseLinks
                      class="mt-3 justify-center text-wa-ink-muted"
                    />
                    <!-- What Pro is, the AI first, for whoever wants to read
                         before paying. The PDF is still made when they are
                         back subscribed. -->
                    <NuxtLink
                      :to="subscribeLink"
                      class="mt-3 block text-center text-xs font-semibold text-wa-accent no-underline hover:underline"
                      data-pdf-subscribe-more
                      @click="subscribeForPdf('pdf_popup_more')"
                    >
                      {{ $t("popupSubscriptionMore") }}
                    </NuxtLink>
                  </div>

                  <div class="plan-option mt-4">
                    <div class="flex items-baseline justify-between gap-4">
                      <span class="text-sm font-semibold text-wa-ink">
                        {{ $t("oneTimeTitle") }}
                      </span>
                      <span class="whitespace-nowrap">
                        <s class="mr-2 text-sm text-wa-ink-faint">{{
                          oneTimeListPrice
                        }}</s>
                        <strong class="text-xl text-wa-ink">{{
                          oneTimePrice
                        }}</strong>
                      </span>
                    </div>
                    <p class="m-0 mt-2 text-sm text-wa-ink-muted">
                      {{ $t("popupOneTimePerk") }}
                    </p>
                    <CheckoutConsent
                      ref="oneTimeConsent"
                      source="pdf_download_popup"
                      class="mt-3 text-wa-ink"
                    />
                    <UiButton
                      variant="secondary"
                      class="mt-3"
                      block
                      :loading="isOneTimeLoading"
                      @click="payOneTimeStripe"
                    >
                      <IconCard v-if="!isOneTimeLoading" />
                      <span
                        >{{ $t("chooseOneTime") }} ({{ oneTimePrice }})</span
                      >
                    </UiButton>
                  </div>
                  <p
                    class="m-0 mt-3 text-center text-xs text-wa-ink-faint"
                    v-html="$t('popupInfo')"
                  ></p>
                </template>
              </div>
            </div>
          </UiDialog>
        </div>
        <p
          v-if="saveReady === 'full'"
          class="m-0 mt-2 text-center text-xs text-wa-ink-faint"
          data-pdf-save-hint
        >
          {{ $t("pdfSaveReadyHint") }}
        </p>

        <!-- Printing: the same PDF, to paper. Under the download on every
             page that offers the chat PDF; see utils/pdf/printPdf.ts. -->
        <div v-if="!court" class="mt-3 flex flex-col items-center">
          <UiButton
            variant="secondary"
            size="lg"
            data-pdf-print
            :class="{ 'pdf-print--ready': printReady }"
            :loading="job === 'print'"
            :disabled="(isLoading && job !== 'print') || !!voiceRun"
            @click="printPdf"
          >
            <svg
              v-if="job !== 'print'"
              viewBox="0 0 24 24"
              class="h-[18px] w-[18px]"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"
              />
              <rect x="6" y="14" width="12" height="7" rx="1" />
            </svg>
            {{ printReady ? $t("pdfTool.printOpen") : $t("pdfTool.print") }}
          </UiButton>
          <p class="m-0 mt-2 max-w-[420px] text-xs text-wa-ink-faint">
            {{
              printReady
                ? $t("pdfPrintReadyHint")
                : hasFullAccess
                  ? $t("pdfTool.printHintFull")
                  : $t("pdfTool.printHint")
            }}
          </p>
        </div>
      </div>
    </div>

    <!-- Asked once, on the way to a full PDF of a chat with voice messages
         that have no transcript yet. -->
    <UiDialog v-model="showVoicePrompt" width="480">
      <div
        class="wa-scope overflow-hidden rounded-token-lg bg-white shadow-raised"
        data-voice-prompt
      >
        <div class="px-7 pb-7 pt-7 text-left">
          <h3 class="m-0 text-xl font-bold text-wa-ink">
            {{ $t("voiceTranscript.promptTitle") }}
            <span class="voice-card__pro">{{ $t("pdfTool.design.pro") }}</span>
          </h3>
          <p class="m-0 mt-3 text-sm leading-relaxed text-wa-ink">
            {{ $t("voiceTranscript.promptBody", { count: voicePending }) }}
          </p>
          <p class="m-0 mt-2 text-sm leading-relaxed text-wa-ink-muted">
            {{ voiceEstimateText }}
          </p>
          <p
            v-if="!voiceModelDownloaded"
            class="m-0 mt-2 text-xs text-wa-ink-faint"
          >
            {{ $t("voiceTranscript.downloadNote", { size: voiceDownloadMb }) }}
          </p>
          <label
            class="voice-card__field mt-4 flex items-center gap-2 text-sm text-wa-ink-muted"
          >
            {{ $t("voiceTranscript.language") }}
            <select
              v-model="voiceLanguage"
              class="voice-card__select"
              name="voice-prompt-language"
            >
              <option
                v-for="option in voiceLanguages"
                :key="option.value"
                :value="option.value"
              >
                {{ option.label }}
              </option>
            </select>
          </label>
          <label
            class="voice-card__field mt-3 flex items-center gap-2 text-sm text-wa-ink-muted"
          >
            {{ $t("voiceTranscript.model") }}
            <select
              v-model="voiceModelChoice"
              class="voice-card__select"
              name="voice-prompt-model"
            >
              <option
                v-for="option in voiceModels"
                :key="option.value"
                :value="option.value"
              >
                {{ option.label }}
              </option>
            </select>
          </label>
          <p
            v-if="voiceSuggestAccurate"
            class="m-0 mt-2 text-xs text-wa-ink-muted"
          >
            {{ $t("voiceTranscript.suggestAccurate") }}
          </p>
          <UiButton
            size="lg"
            class="mt-6"
            block
            data-voice-prompt-yes
            @click="answerVoicePrompt(true)"
          >
            {{ $t("voiceTranscript.promptYes") }}
          </UiButton>
          <UiButton
            variant="secondary"
            class="mt-3"
            block
            data-voice-prompt-no
            @click="answerVoicePrompt(false)"
          >
            {{ $t("voiceTranscript.promptNo") }}
          </UiButton>
        </div>
      </div>
    </UiDialog>

    <!-- Pricing Section -->
    <div v-if="!hasFullAccess && !scriptGap" class="mt-12">
      <h3 class="m-0 text-xl font-bold text-wa-ink md:text-2xl">
        {{ $t("pricingTitle") }}
      </h3>
      <p class="m-0 mt-2 text-sm text-wa-ink-muted">
        {{ $t("pricingSubtitle") }}
      </p>

      <div class="mt-6 grid gap-4 md:grid-cols-3">
        <!-- Free -->
        <div class="pricing-card">
          <div>
            <p class="pricing-card__title">{{ $t("freeTierTitle") }}</p>
            <p class="pricing-card__text">{{ $t("freeTierDescription") }}</p>
          </div>
          <div>
            <UiButton
              variant="secondary"
              block
              :loading="job === 'sample'"
              :disabled="busy"
              data-pdf-sample
              @click="handleFreePdfClick"
            >
              <IconDownload v-if="job !== 'sample'" />
              <span
                v-html="
                  saveReady === 'sample'
                    ? $t('pdfSaveOpen')
                    : $t('downloadFreePreviewPDF')
                "
              ></span>
            </UiButton>
            <p
              v-if="saveReady === 'sample'"
              class="m-0 mt-2 text-xs text-wa-ink-faint"
              data-pdf-save-hint
            >
              {{ $t("pdfSaveReadyHint") }}
            </p>
            <p class="pricing-card__price">{{ freePrice }}</p>
          </div>
        </div>

        <!-- One-time -->
        <div class="pricing-card">
          <div>
            <p class="pricing-card__title">{{ $t("oneTimeTitle") }}</p>
            <p class="pricing-card__text">
              {{ $t("oneTimeDescription", { price: oneTimePrice }) }}
            </p>
          </div>
          <div>
            <UiButton
              variant="secondary"
              block
              @click="
                showDownloadPopup = true;
                trackFullPdfInterest('pdf_full_card');
              "
            >
              <IconDownload />
              <span v-html="$t(fullPdfLabel)"></span>
            </UiButton>
            <p class="pricing-card__price">
              {{ oneTimePrice }}
              <span class="pricing-card__badge">-{{ discountPercent }}%</span>
              <s class="pricing-card__was">{{ oneTimeListPrice }}</s>
            </p>
          </div>
        </div>

        <!-- Subscription: the one we push, as its first month is the cheapest
             way to the full PDF. First on phones, where the cards stack. -->
        <div
          class="pricing-card pricing-card--featured order-first md:order-none"
        >
          <span class="pricing-card__ribbon">{{ $t("bestValue") }}</span>
          <div>
            <p class="pricing-card__title">{{ $t("subscriptionTitle") }}</p>
            <p class="pricing-card__text">
              {{
                $t("subscriptionDescription", {
                  price: introPrice,
                  monthlyPrice: subscriptionPrice,
                })
              }}
            </p>
          </div>
          <div>
            <SubscribeBtn
              variant="primary"
              source="pdf_pricing_card"
              @click="subscribeForPdf()"
            />
            <p class="pricing-card__price">
              {{ $t("subscriptionPriceFirstMonth", { price: introPrice }) }}
            </p>
            <p class="pricing-card__was pricing-card__was--block">
              {{ $t("then") }}
              {{ $t("subscriptionPriceAfter", { price: subscriptionPrice }) }}
            </p>
          </div>
        </div>
      </div>
    </div>
    <!-- The analysis page's charts, drawn off screen for the PDF. -->
    <PdfAnalyticsCapture
      v-if="!court && !chatView && !scriptGap"
      ref="analyticsCapture"
    />
  </div>
</template>

<script>
// file-saver is CJS: the named import resolves to undefined when Nitro
// renders this component on the server, which 500s the whole prerender.
import { messageAttachments } from "~/utils/messageAttachments";
import FileSaver from "file-saver";
import { markRaw, toRaw } from "vue";
import {
  analyticsChat,
  analyticsEcommerce,
  analyticsTools,
  ITEM_FULL_PDF,
  ITEM_PRO_SUBSCRIPTION,
} from "~/composables/useAnalytics";
import {
  fetchOneTimeCheckoutUrl,
  fetchSubscriptionCheckoutUrl,
  goToCheckout,
  onBackFromCheckout,
  warmCheckout,
} from "~/utils/subscription";
import {
  INTRO_PRICE,
  ONE_TIME_DISCOUNT_PERCENT,
  ONE_TIME_LIST_PRICE,
  ONE_TIME_PRICE,
  SUBSCRIPTION_PRICE,
  formatPrice,
} from "~/utils/pricing";
import { chatFingerprint } from "~/utils/chatFingerprint";
import { scrollToSettled } from "~/utils/scroll";
import { renderChatViewPdf, renderCourtPdf } from "~/utils/pdf";
import {
  isIOS,
  openPreparedPdf,
  opensPdfInTab,
  printInFrame,
  removePrintFrame,
} from "~/utils/pdf/printPdf";
import { hasCustomCover, isPremiumDesign } from "~/utils/pdf/chatDesign";
import { Chat } from "~/utils/transformChatData";
import {
  pdfPrintedNames,
  pdfScriptGap,
  withPrintedNames,
} from "~/utils/pdf/pdfScriptGap";
import { scriptNames } from "~/utils/pdf/scriptGap";
import { chatMessenger, chatMessengerName } from "~/utils/messengers/supported";
import { chatPdfLabels, chatTitleFor } from "~/utils/pdf/chatLabels";
import { normalizeChatViewOptions } from "~/utils/pdf/chatStyles";
import { filterChatMessages } from "~/utils/pdf/chatView";
import { useLibrary } from "~/composables/useLibrary";
import {
  chooseVoiceModel,
  countVoiceMessages,
  getVoiceTranscript,
  isStopped,
  clearVoiceIntent,
  hasVoiceIntent,
  isTranscriptionModelDownloaded,
  rememberVoiceIntent,
  stopTranscribing,
  transcribeVoiceNotes,
  transcriptsFor,
  voiceModel,
  voiceNotesIn,
  voicePlanHere,
} from "~/utils/transcribe/voiceTranscripts";
import { voicePlan, workPerAudioSecond } from "~/utils/transcribe/models";
import { voiceDuration } from "~/utils/pdf/voiceNote";
import { getAttachmentBytes } from "~/utils/attachments";
import { defaultPaper } from "~/utils/pdf/paperDefault";
import pdfExampleImage from "~/assets/img/whatsapp-to-pdf-example.webp";
import PdfAnalyticsCapture from "~/components/pdf/AnalyticsCapture.vue";
import { resolveStyle } from "~/utils/pdf/chatDesign";
import { courtFileName, courtLanguage } from "~/utils/courtDocument";
import {
  formatExactTimestamp,
  formatFileSize,
  formatHash,
} from "~/utils/courtEvidence";

export default {
  components: { PdfAnalyticsCapture },
  props: {
    chat: { type: Object, required: true },
    attachments: { type: Array, default: () => [] },
    ego: { type: String, required: true },
    // name, size and SHA-256 of the uploaded export, for the court PDF
    source: { type: Object, default: null },
    isValidSubscription: { type: Boolean, default: false },
    // the court evidence transcript instead of the visual story
    court: { type: Boolean, default: false },
    // the court transcript's paper: "a4" or "letter"
    courtPaper: { type: String, default: "a4" },
    // the court transcript's language (utils/courtDocument)
    courtLanguage: { type: String, default: "en" },
    // an excerpt instead of the whole chat: utils/courtPeriod.js's selection.
    // Access stays tied to the whole chat, which is what `chat` always is.
    courtPeriod: { type: Object, default: null },
    // the chat as on a phone, as designed in the WhatsApp to PDF tool:
    // { options, title, labels(printed, total), locale, assets } — see
    // utils/pdf/chatPdf.ts. Without it (the analyzer) the same PDF is made in
    // its default look.
    chatView: { type: Object, default: null },
  },
  // whether a PDF is being made: what it is made of can't change meanwhile
  emits: ["building"],
  setup() {
    return {
      oneTimePurchase: useOneTimePurchase(),
      purchaseDelivery: usePurchaseDelivery(),
      subscribeLink: useSubscribeLink(),
      localePath: useLocalePath(),
      sharedChat: useSharedChat(),
      library: useLibrary(),
      baseUrl: useRuntimeConfig().public.baseUrl,
      pdfExampleImage,
      analyticsEcommerce,
    };
  },
  data() {
    return {
      showDownloadPopup: false,
      isLoading: false,
      isOneTimeLoading: false,
      isSubscriptionLoading: false,
      discountPercent: ONE_TIME_DISCOUNT_PERCENT,
      progress: 0,
      pdfFileType: null,
      // which button's PDF is being made: "full", "sample" or "print"
      job: null,
      // "charts", "preparing" or "pages": what the status line says
      phase: null,
      // Safari and iOS: a PDF made for printing, opened on the next tap
      printReady: false,
      // iPhone and iPad: the button ("full" or "sample") whose PDF is made
      // and handed to the share sheet on its next tap
      saveReady: null,
      // The export outlives a navigation away from the page; don't trigger a
      // download from a component that is already gone.
      isUnmounted: false,
      // the chat whose script notice was counted (GA4)
      scriptGapTracked: null,
      // Voice messages as text: a Whisper code, or "auto" to detect it
      voiceLanguage: "auto",
      // while transcribing: { phase, percent, done, total, secondsLeft }
      voiceRun: null,
      // the last run's { transcribed, failed }
      voiceResult: null,
      voiceError: false,
      showVoicePrompt: false,
      // the answer to the prompt, for this visit: true, false or null
      voiceChoice: null,
      // seconds of audio still to transcribe, once counted for the prompt
      voiceSeconds: null,
      // how each model would run here: on the CPU until WebGPU is asked
      voicePlans: {
        base: voicePlan("base", "wasm"),
        small: voicePlan("small", "wasm"),
      },
      // bumped when a download may have finished: localStorage isn't reactive
      voiceDownloads: 0,
    };
  },
  computed: {
    /** What the paid button gives: with a period chosen, not the full chat. */
    fullPdfLabel() {
      return this.court && this.courtPeriod
        ? "downloadExcerptPDF"
        : "downloadFullChatPDF";
    },
    statusText() {
      if (this.phase === "charts") return this.$t("pdfStatusCharts");
      if (this.progress >= 100) return this.$t("pdfAssembling");
      if (this.progress > 0) {
        return this.$t("pdfStatusPages", {
          percent: Math.round(this.progress),
        });
      }
      return this.$t("pdfStatusPreparing");
    },
    /**
     * Every amount in this table goes through one formatter: it used to quote
     * "7,99 Euro", "7.99 EUR" and "15 EUR" within a single card.
     */
    freePrice() {
      return formatPrice(0, this.$i18n.locale);
    },
    oneTimePrice() {
      return formatPrice(ONE_TIME_PRICE, this.$i18n.locale);
    },
    oneTimeListPrice() {
      return formatPrice(ONE_TIME_LIST_PRICE, this.$i18n.locale);
    },
    introPrice() {
      return formatPrice(INTRO_PRICE, this.$i18n.locale);
    },
    subscriptionPrice() {
      return formatPrice(SUBSCRIPTION_PRICE, this.$i18n.locale);
    },
    /** ["2.4 MB", "536 Messages", "2019-08-26 – 2021-02-16"] */
    fileSummary() {
      const messages = toRaw(this.chat).chatObject || [];
      const day = (message) => formatExactTimestamp(message?.date).slice(0, 10);
      return [
        this.source?.size && formatFileSize(this.source.size),
        `${messages.length.toLocaleString()} ${this.$t("messages")}`,
        messages.length && `${day(messages[0])} – ${day(messages.at(-1))}`,
      ].filter(Boolean);
    },
    /** Files the chat refers to, and how many of them the upload contains. */
    media() {
      const names = new Set(
        (toRaw(this.chat).chatObject || [])
          .flatMap(messageAttachments)
          .map(({ fileName }) => fileName)
          .filter(Boolean),
      );
      const found = [...names].filter((name) =>
        this.attachments.some((file) => file.name.includes(name)),
      ).length;
      return { found, total: names.size };
    },
    sourceHashLines() {
      return formatHash(this.source?.sha256, 2);
    },
    courtFeatures() {
      return [1, 2, 3, 4].map((index) =>
        this.$t(`pdfStyleCourtFeature${index}`),
      );
    },
    /** Anything that makes a PDF or transcribes is running. */
    busy() {
      return this.isLoading || !!this.voiceRun;
    },
    /** The voice messages whose audio is in the upload: what can be done. */
    voiceNotes() {
      if (this.court || !import.meta.client) return [];
      return voiceNotesIn(this.voiceMessages, toRaw(this.attachments));
    },
    /**
     * The messages the PDF is made of (the tool's filters, or the
     * analyzer's default), for which voice messages to offer.
     */
    voiceMessages() {
      const chat = toRaw(this.chat);
      const participants = Object.keys(chat.personColorMap || {});
      const options = this.chatView?.options || {
        ...normalizeChatViewOptions(null, this.ego),
      };
      return filterChatMessages(chat.chatObject || [], options, participants);
    },
    /** Voice messages in the PDF's messages, with their audio or not. */
    voiceMessageCount() {
      if (this.court || !import.meta.client) return 0;
      return countVoiceMessages(this.voiceMessages);
    },
    voiceTranscripts() {
      return transcriptsFor(this.currentChatFingerprint);
    },
    voiceTranscribedCount() {
      const done = this.voiceTranscripts;
      return this.voiceNotes.filter((note) =>
        getVoiceTranscript(done, note.fileName),
      ).length;
    },
    voicePending() {
      return this.voiceNotes.length - this.voiceTranscribedCount;
    },
    /** "base", or "small" for "more accurate": kept in this browser. */
    voiceModelChoice: {
      get() {
        return voiceModel();
      },
      set(model) {
        chooseVoiceModel(model);
      },
    },
    /** How the chosen model runs here: its device and download. */
    voicePlan() {
      return this.voicePlans[this.voiceModelChoice];
    },
    voiceDownloadMb() {
      return this.voicePlan.megabytes;
    },
    voiceModelDownloaded() {
      // localStorage is not reactive: read again after a run
      void this.voiceDownloads;
      return isTranscriptionModelDownloaded(this.voicePlan.files);
    },
    voiceModels() {
      return [
        {
          value: "base",
          label: this.$t("voiceTranscript.modelBase", {
            size: this.voicePlans.base.megabytes,
          }),
        },
        {
          value: "small",
          label: this.$t("voiceTranscript.modelSmall", {
            size: this.voicePlans.small.megabytes,
          }),
        },
      ];
    },
    /**
     * Whisper base is weakest in French (FLEURS: 28.5 % of words wrong,
     * small 15.0 %): there, "more accurate" is worth its download.
     */
    voiceSuggestAccurate() {
      if (this.voiceModelChoice !== "base") return false;
      return (
        this.voiceLanguage === "fr" ||
        (this.voiceLanguage === "auto" && this.$i18n.locale === "fr")
      );
    },
    voiceLanguages() {
      // Whisper's codes, each named in its own language
      return [
        { value: "auto", label: this.$t("voiceTranscript.auto") },
        { value: "en", label: "English" },
        { value: "es", label: "Español" },
        { value: "de", label: "Deutsch" },
        { value: "fr", label: "Français" },
        { value: "it", label: "Italiano" },
        { value: "pt", label: "Português" },
      ];
    },
    voiceStatusText() {
      const run = this.voiceRun;
      if (!run) return "";
      if (run.phase === "download") {
        return run.percent >= 100
          ? this.$t("voiceTranscript.starting")
          : this.$t("voiceTranscript.downloading", {
              percent: Math.round(run.percent),
            });
      }
      const step = this.$t("voiceTranscript.progress", {
        done: Math.min(run.done + 1, run.total),
        total: run.total,
      });
      const left =
        run.secondsLeft === null
          ? this.$t("voiceTranscript.estimating")
          : this.$t("voiceTranscript.timeLeft", {
              time: this.voiceDurationText(run.secondsLeft),
            });
      return `${step} · ${left}`;
    },
    /** "About 6 min of audio; usually about 2 min to write out." */
    voiceEstimateText() {
      if (this.voiceSeconds === null)
        return this.$t("voiceTranscript.counting");
      // As measured on a laptop for this model and device (models.js);
      // phones take longer, and the progress says so.
      const pace = workPerAudioSecond(
        this.voicePlan.model,
        this.voicePlan.device,
      );
      return this.$t("voiceTranscript.estimate", {
        audio: this.voiceDurationText(this.voiceSeconds),
        time: this.voiceDurationText(Math.max(10, this.voiceSeconds * pace)),
      });
    },
    /** Where this section is, for analytics. */
    pdfPlace() {
      if (this.court) return "court";
      return this.chatView ? "pdf_tool" : "analyzer";
    },
    /** What a full download is reported as. */
    fullFileType() {
      if (this.chatView) return "pdf_full_chat";
      return this.court ? "pdf_full_court" : "pdf_full";
    },
    /** What the court transcript is made as, for noticing a change. */
    courtDocument() {
      const { from, to } = this.courtPeriod ?? {};
      return [this.courtPaper, this.courtLanguage, from, to].join(" ");
    },
    fileName() {
      if (this.court) {
        return courtFileName({
          language: this.courtLanguage,
          name: String(this.ego).trim(),
          period: this.courtPeriod,
        });
      }
      // Named after the chat, like its cover: the other person or the group.
      const participants = Object.keys(toRaw(this.chat).personColorMap || {});
      const title =
        this.chatView?.title ??
        chatTitleFor(participants, this.ego, this.printedNames);
      // a file name, not a path: no slashes from a group's name
      const safe = String(title)
        .replace(/[\\/:*?"<>|]/g, "-")
        .trim();
      return this.chatView
        ? `${chatMessengerName(toRaw(this.chat))} Chat - ${safe}.pdf`
        : `WhatsAnalyze - ${safe}.pdf`;
    },
    /** Identifies the chat on screen, to tie a single payment to it. */
    currentChatFingerprint() {
      // toRaw: reading every message through the reactive proxy would make
      // this depend on each one of them, and the chat's lazy getters mutate
      // themselves — the fingerprint would be recomputed over the whole chat
      // again and again while the PDF is being built.
      return chatFingerprint(toRaw(this.chat));
    },
    /**
     * Letters in this chat that the PDF's fonts can't draw, in enough of it
     * that the PDF would come out with blank messages: then no PDF is
     * offered, only the reason (utils/pdf/scriptGap.js).
     */
    scriptGap() {
      return pdfScriptGap(this.chat);
    },
    /** Names the PDF prints differently (utils/pdf/printedNames.js). */
    printedNames() {
      return pdfPrintedNames(
        this.chat,
        this.court
          ? courtLanguage(this.courtLanguage).t("person")
          : this.$t("person"),
      );
    },
    /** The chat for the PDF's charts, with its people named as in the PDF. */
    chartsChat() {
      const chat = toRaw(this.chat);
      const messages = withPrintedNames(chat.chatObject, this.printedNames);
      return messages === chat.chatObject ? chat : markRaw(new Chat(messages));
    },
    /** The first few of them, "𝓢𝓪𝓻𝓪𝓱 → Sarah", said before anyone pays. */
    printedNamesList() {
      const changed = Object.entries(this.printedNames);
      const shown = changed
        .slice(0, 5)
        // Isolated, so an Arabic name doesn't turn the arrow's sides around.
        .map(
          ([name, printed]) => `\u2068${name}\u2069 → \u2068${printed}\u2069`,
        )
        .join(", ");
      return changed.length > 5 ? `${shown} +${changed.length - 5}` : shown;
    },
    /** "Japanese and Korean", in the reader's language; "" if unnamed. */
    scriptGapLanguages() {
      if (!this.scriptGap) return "";
      return scriptNames(this.scriptGap.scripts, this.$i18n.locale);
    },
    /** Unlocked by a subscription or by a single payment for this chat. */
    hasFullAccess() {
      return (
        this.isValidSubscription ||
        unlocksChat(this.oneTimePurchase, this.currentChatFingerprint)
      );
    },
  },
  watch: {
    isLoading(building) {
      this.$emit("building", building);
    },
    // Another court document: one made for saving earlier is stale.
    courtDocument() {
      this.releaseSave();
    },
    // The buyer's status card says what this one does.
    statusText(status) {
      if (this.purchaseDelivery?.stage !== "building") return;
      this.purchaseDelivery = { ...this.purchaseDelivery, status };
    },
    progress(progress) {
      if (this.purchaseDelivery?.stage !== "building") return;
      this.purchaseDelivery = { ...this.purchaseDelivery, progress };
    },
    oneTimePurchase() {
      this.downloadPurchasedPdf();
    },
    // While a paid PDF waits on its voice messages, the status card says
    // how far the transcription is.
    voiceStatusText(status) {
      if (this.purchaseDelivery?.stage !== "building" || !status) return;
      this.purchaseDelivery = { ...this.purchaseDelivery, status };
    },
    "voiceRun.percent"(progress) {
      if (this.purchaseDelivery?.stage !== "building") return;
      this.purchaseDelivery = { ...this.purchaseDelivery, progress };
    },
    // The export dropped again for a paid PDF that waits on its audio.
    "voiceNotes.length"(count) {
      if (count && this.purchaseDelivery?.stage === "media") {
        this.downloadPurchasedPdf();
      }
    },
    // Voice messages to offer: ask now whether WebGPU can run the model, for
    // the download size the card shows. Not on every page: a GPU adapter is
    // not free on a laptop with two.
    voiceMessageCount: {
      immediate: true,
      handler(count) {
        if (count) this.planVoice();
      },
    },
    // Another model: its own transcripts, so a PDF made with the other
    // model's is stale, and the estimate is for what it still has to do.
    voiceModelChoice() {
      this.voiceResult = null;
      this.voiceError = false;
      this.voiceSeconds = null;
      this.releasePrint();
      this.releaseSave();
      if (this.showVoicePrompt) this.countVoiceSeconds();
    },
    // The buyer was told to upload the paid chat again — deliver it the moment
    // they do, without making them hunt for the button.
    currentChatFingerprint() {
      if (this.voiceRun) this.stopVoice();
      this.voiceChoice = null;
      this.voiceSeconds = null;
      this.voiceResult = null;
      this.voiceError = false;
      this.showVoicePrompt = false;
      this.downloadPurchasedPdf();
    },
    // Another chat, design or access: a PDF made for printing or saving is
    // stale.
    chat() {
      this.releasePrint();
      this.releaseSave();
    },
    chatView() {
      this.releasePrint();
      this.releaseSave();
    },
    hasFullAccess() {
      this.releasePrint();
      this.releaseSave();
    },
    // New voice transcripts: a PDF made before them would leave them out.
    voiceTranscribedCount() {
      this.releasePrint();
      this.releaseSave();
    },
    // The subscription is checked after the page is up, and may come later.
    isValidSubscription() {
      this.downloadPurchasedPdf();
    },
    // Counted once per chat, as the notice shows.
    scriptGap: {
      immediate: true,
      handler(gap) {
        if (!gap || !import.meta.client) return;
        const fingerprint = this.currentChatFingerprint;
        if (this.scriptGapTracked === fingerprint) return;
        this.scriptGapTracked = fingerprint;
        analyticsChat.pdfScriptUnsupported(
          this.pdfPlace,
          gap.scripts,
          chatMessenger(toRaw(this.chat)),
        );
      },
    },
  },
  mounted() {
    this.downloadPurchasedPdf();
    this.warmAnalyticsWhenNear();
    this.stopBackListener = onBackFromCheckout(() => {
      this.isSubscriptionLoading = false;
      this.isOneTimeLoading = false;
    });
  },
  beforeUnmount() {
    this.isUnmounted = true;
    this.stopBackListener?.();
    if (this.voiceRun) stopTranscribing();
    this.warmObserver?.disconnect();
    this.releasePrint();
    this.releaseSave();
  },
  methods: {
    /**
     * Start the download the buyer just paid for, with a single payment or a
     * subscription taken out from this chat's paywall. Either is cleared first
     * so that later navigations within the session do not download it again.
     */
    downloadPurchasedPdf() {
      const purchase = useOneTimePurchase();
      const fingerprint = this.currentChatFingerprint;
      // Only deliver into the chat that was paid for. If a different one is on
      // screen the purchase stays pending until that chat is uploaded again.
      const bought =
        purchase.value?.pendingDownload &&
        unlocksChat(purchase.value, fingerprint);
      // Subscribed from this chat's paywall: the PDF is what they came for.
      const subscribed =
        !bought && this.isValidSubscription && subscribedPdfOwed(fingerprint);
      if (!bought && !subscribed) return;

      // Stripe drops the buyer back at the top of a long page. Bring them down
      // to the download section, where the PDF they paid for is being built.
      this.$nextTick(() => scrollToSettled("#payButton", { offset: 100 }));

      // Paid for with the voice messages as text, but the chat came back
      // without its audio: wait for the export to be dropped again (the
      // voiceNotes watcher comes back here), rather than hand over a PDF
      // without what they asked for.
      const wantsVoice = hasVoiceIntent(fingerprint);
      if (wantsVoice && this.voiceMessageCount && !this.voiceNotes.length) {
        this.purchaseDelivery = { stage: "media" };
        return;
      }

      if (bought) {
        purchase.value = { ...purchase.value, pendingDownload: false };
      } else {
        takeSubscribedPdf(fingerprint);
      }
      this.$nextTick(() => this.deliverPurchase(wantsVoice));
    },
    /**
     * The paid PDF: its voice messages transcribed first, with progress in
     * the voice card and the status card, where they were asked for. Paid
     * for without saying, a chat with voice messages asks, as for anyone
     * with access.
     */
    async deliverPurchase(wantsVoice) {
      const fingerprint = this.currentChatFingerprint;
      clearVoiceIntent();
      if (!wantsVoice && this.voicePending && this.voiceChoice === null) {
        this.purchaseDelivery = null;
        this.showVoicePrompt = true;
        this.countVoiceSeconds();
        return;
      }
      this.purchaseDelivery = {
        stage: "building",
        status: this.$t("pdfStatusPreparing"),
        progress: 0,
      };
      if (wantsVoice && this.voicePending) {
        this.voiceChoice = true;
        this.$nextTick(() =>
          scrollToSettled("[data-voice-transcripts]", { offset: 100 }),
        );
        // Stopped or failed part way: the PDF they paid for still comes,
        // with what was transcribed.
        await this.transcribeVoice();
        if (this.isUnmounted || fingerprint !== this.currentChatFingerprint) {
          this.purchaseDelivery = null;
          return;
        }
        this.purchaseDelivery = {
          stage: "building",
          status: this.$t("pdfStatusPreparing"),
          progress: 0,
        };
      }
      const delivered = await this.downloadFull();
      // the page went away meanwhile: nothing was delivered, nor did it fail
      if (this.isUnmounted) {
        this.purchaseDelivery = null;
        return;
      }
      this.purchaseDelivery = {
        stage: delivered ? "ready" : "failed",
        // iPhone and iPad: made, but saved only by a tap of their own
        tapToSave: delivered && this.saveReady === "full",
      };
    },
    /**
     * Back subscribed, they get this chat's PDF made for them, whichever way
     * they went from here: the dialog, its link to /subscribe or the pricing
     * card (whose button records its own click).
     */
    subscribeForPdf(source) {
      if (source) analyticsEcommerce.pricingCtaClick(source);
      rememberSubscribeForPdf(this.currentChatFingerprint, this.$route.path);
    },
    /**
     * The dialog's subscription goes to Stripe at once. Stripe returns to
     * /subscribe, which confirms it and sends them back here for the PDF.
     */
    async paySubscriptionStripe() {
      if (this.isSubscriptionLoading) return;
      this.subscribeForPdf("pdf_popup");
      this.isSubscriptionLoading = true;
      try {
        const returnPath = `${window.location.origin}${this.localePath(
          "/subscribe",
        )}`;
        const from = encodeURIComponent(this.$route.path);
        await goToCheckout({
          checkoutType: "subscription",
          source: "pdf_download_popup",
          sourcePage: this.$route.path,
          fetchUrl: (sourcePage) =>
            fetchSubscriptionCheckoutUrl({
              successUrl: `${returnPath}?session_id={CHECKOUT_SESSION_ID}&from=${from}`,
              cancelUrl: window.location.href,
              sourcePage,
            }),
        });
      } catch (err) {
        console.error("Error creating subscription Stripe checkout:", err);
        alert(this.$t("subscribePage.errorCheckout"));
        this.isSubscriptionLoading = false;
      }
    },
    /**
     * Someone reached for the paid PDF. The dialog leads with the
     * subscription, so both products are on view.
     */
    trackFullPdfInterest(source) {
      analyticsEcommerce.viewItem(source, ITEM_FULL_PDF);
      analyticsEcommerce.viewItem(source, ITEM_PRO_SUBSCRIPTION);
      warmCheckout();
    },
    handleFreePdfClick() {
      // a second tap on iPhone hands over the PDF, it starts no new one
      const handOver = this.saveReady === "sample";
      this.downloadSample();
      if (!handOver)
        analyticsChat.download("pdf_sample", undefined, this.pdfPlace);
    },
    /**
     * The full PDF, from its buttons: a chat with voice messages that have
     * no transcript yet asks first whether to write them out (once a visit).
     */
    requestFullDownload() {
      if (this.voicePending && this.voiceChoice === null) {
        this.showDownloadPopup = false;
        this.showVoicePrompt = true;
        this.countVoiceSeconds();
        return Promise.resolve(false);
      }
      return this.downloadFull();
    },
    async answerVoicePrompt(transcribe) {
      this.showVoicePrompt = false;
      this.voiceChoice = transcribe;
      const fingerprint = this.currentChatFingerprint;
      if (transcribe) {
        // Stopped or failed: no PDF without asking, they are right here.
        const finished = await this.transcribeVoice();
        if (
          !finished ||
          this.isUnmounted ||
          fingerprint !== this.currentChatFingerprint
        )
          return;
      }
      await this.downloadFull();
    },
    /** How much audio is left to transcribe, for the prompt's estimate. */
    async countVoiceSeconds() {
      if (this.voiceSeconds !== null) return;
      const fingerprint = this.currentChatFingerprint;
      const done = this.voiceTranscripts;
      const attachments = toRaw(this.attachments);
      let seconds = 0;
      for (const note of this.voiceNotes) {
        if (getVoiceTranscript(done, note.fileName)) continue;
        const bytes = await getAttachmentBytes(
          note.fileName,
          attachments,
        ).catch(() => undefined);
        seconds += (await voiceDuration(bytes, note.fileName)) || 10;
      }
      if (fingerprint === this.currentChatFingerprint) {
        this.voiceSeconds = seconds;
      }
    },
    /** Without Pro: the paywall, where the option is part of what they get. */
    unlockVoice() {
      this.trackFullPdfInterest("pdf_voice_transcript");
      // Back from checkout, the PDF they paid for is made with them.
      rememberVoiceIntent(this.currentChatFingerprint);
      this.showDownloadPopup = true;
    },
    /** Resolves to whether every voice message was gone through. */
    async transcribeVoice() {
      if (!this.hasFullAccess) {
        this.unlockVoice();
        return false;
      }
      if (this.voiceRun) return false;
      this.voiceError = false;
      this.voiceResult = null;
      this.voiceRun = { phase: "download", percent: 0 };
      const startedAt = performance.now();
      const plan = await this.planVoice();
      // What runs: the GPU as planned, or the CPU if it did not start.
      let running = plan;
      const which = () => ({ model: running.model, device: running.device });
      analyticsTools.voiceTranscribe("started", {
        count: this.voicePending,
        modelCached: this.voiceModelDownloaded,
        language: this.voiceLanguage,
        ...which(),
      });
      try {
        this.voiceResult = await transcribeVoiceNotes({
          notes: this.voiceNotes,
          attachments: toRaw(this.attachments),
          fingerprint: this.currentChatFingerprint,
          language: this.voiceLanguage === "auto" ? null : this.voiceLanguage,
          plan,
          onProgress: (progress) => {
            if (!this.isUnmounted) this.voiceRun = progress;
          },
          onPlan: (ready) => (running = ready),
        });
        this.voiceSeconds = null;
        if (this.voiceResult.transcribed) {
          void this.library.recordActivity(
            toRaw(this.chat).chatObject,
            "voice",
          );
        }
        analyticsTools.voiceTranscribe("finished", {
          transcribed: this.voiceResult.transcribed,
          failed: this.voiceResult.failed,
          durationMs: performance.now() - startedAt,
          ...which(),
        });
        return true;
      } catch (error) {
        const durationMs = performance.now() - startedAt;
        const phase = this.voiceRun?.phase;
        if (isStopped(error)) {
          analyticsTools.voiceTranscribe("stopped", {
            durationMs,
            phase,
            ...which(),
          });
        } else {
          analyticsTools.voiceTranscribe("failed", {
            durationMs,
            phase,
            reason: String(error?.message || error),
            ...which(),
          });
          this.voiceError = true;
          console.error("Voice transcription failed", error);
          this.$sentry?.captureException(error);
        }
        return false;
      } finally {
        this.voiceDownloads++;
        this.voiceRun = null;
        // On the CPU from now on if the GPU failed: its sizes on the card.
        if (running.device !== plan.device) this.planVoice();
      }
    },
    /**
     * How the chosen model will run here (WebGPU asked once a page), kept
     * for the sizes on the card. Resolves to the chosen model's plan.
     */
    async planVoice() {
      const [base, small] = await Promise.all([
        voicePlanHere("base"),
        voicePlanHere("small"),
      ]);
      if (!this.isUnmounted) this.voicePlans = { base, small };
      return { base, small }[this.voiceModelChoice];
    },
    stopVoice() {
      this.voiceSeconds = null;
      stopTranscribing();
    },
    /** "45 s", "3 min" */
    voiceDurationText(seconds) {
      return seconds < 60
        ? this.$t("voiceTranscript.seconds", { count: Math.round(seconds) })
        : this.$t("voiceTranscript.minutes", {
            count: Math.round(seconds / 60),
          });
    },
    /** Resolves to whether the PDF was made and handed to the browser. */
    downloadFull() {
      if (this.saveReady !== "full")
        analyticsChat.download(this.fullFileType, undefined, this.pdfPlace);
      this.showDownloadPopup = false;
      return this.download(false);
    },
    async payOneTimeStripe() {
      if (this.isOneTimeLoading) return;
      const consent = this.$refs.oneTimeConsent.read();
      if (!consent) return;
      this.isOneTimeLoading = true;
      try {
        rememberOneTimeCheckoutChat(this.currentChatFingerprint);
        await goToCheckout({
          checkoutType: "one_time",
          source: "pdf_download_popup",
          sourcePage: this.$route.path,
          fetchUrl: (sourcePage) =>
            fetchOneTimeCheckoutUrl({
              // back to this page, where OneTimePurchaseReturn confirms it
              successUrl: `${window.location.origin}${this.$route.path}?session_id={CHECKOUT_SESSION_ID}&payment_success=true`,
              cancelUrl: window.location.href,
              sourcePage,
              consent,
            }),
        });
      } catch (err) {
        console.error("Error creating one-time Stripe checkout:", err);
        alert(this.$t("subscribePage.errorCheckout"));
        this.isOneTimeLoading = false;
      }
    },
    /**
     * Makes the PDF, saying which step it is on: the charts first (the
     * analysis pages), then the pages with a percentage. Shared by every
     * button here, so downloading and printing behave the same on the
     * analyzer and in the tool. Resolves to null when it failed or the page
     * went away meanwhile.
     */
    async buildPdf(isSample, job) {
      if (!import.meta.client || this.isLoading) return null;
      this.isLoading = true;
      this.job = job;
      this.progress = 0;
      this.phase = "preparing";
      const onProgress = (percent) => {
        this.phase = "pages";
        this.progress = percent;
      };

      try {
        // toRaw: the exporter walks every message, and reading them through
        // the reactive proxy would make this component depend on all of them.
        const chat = toRaw(this.chat);
        const attachments = toRaw(this.attachments);

        const view = this.court ? null : this.chatView || this.defaultView();
        // The analysis page's charts, as pictures, for the analysis pages.
        let analytics = [];
        if (view && view.options.analysis !== false) {
          this.phase = "charts";
          analytics = await (view.captureAnalytics
            ? view.captureAnalytics(view.options)
            : this.captureAnalytics(view.options));
          this.phase = "preparing";
        }
        if (this.isUnmounted) return null;
        const blob = view
          ? await renderChatViewPdf({
              chat,
              attachments,
              options: { ...view.options },
              title: view.title,
              names: view.names,
              labels: view.labels,
              locale: view.locale,
              assets: view.currentAssets
                ? await view.currentAssets()
                : view.assets || {},
              isSample,
              onProgress,
              analytics,
              // Pro: the voice messages written out, where they were
              transcripts: this.hasFullAccess
                ? { ...this.voiceTranscripts }
                : {},
            })
          : await renderCourtPdf({
              chat,
              attachments,
              isSample,
              source: toRaw(this.source),
              onProgress,
              paper: this.courtPaper,
              language: this.courtLanguage,
              period: this.courtPeriod,
            });
        if (blob) this.recordPdf(chat, view, isSample);
        return this.isUnmounted ? null : blob;
      } catch (error) {
        this.pdfErrorHandler(error);
        return null;
      } finally {
        this.isLoading = false;
        this.job = null;
        this.phase = null;
        this.progress = 0;
      }
    },
    /** For the hub: which document was made, and the days it covers. */
    recordPdf(chat, view, isSample) {
      const messages = chat.chatObject || [];
      const printed = view
        ? filterChatMessages(
            messages,
            view.options,
            Object.keys(chat.personColorMap || {}),
          )
        : this.courtPeriod
          ? messages.slice(this.courtPeriod.first, this.courtPeriod.last + 1)
          : messages;
      const day = (message) => (message ? +new Date(message.date) : null);
      const tool = !this.court
        ? "pdf"
        : this.$route.path.includes("proof-of-relationship")
          ? "visa"
          : "court";
      void this.library.recordActivity(messages, tool, {
        version: isSample ? "preview" : "full",
        firstDate: day(printed[0]),
        lastDate: day(printed.at(-1)),
      });
    },
    /**
     * Makes the PDF and saves it. `button` is the one tapped, "full" or
     * "sample" (which gives the whole chat too with ?free).
     *
     * On iPhone and iPad a downloaded PDF is not saved: Safari shows it in
     * its viewer, in place of the page. The share sheet has "Save to Files",
     * but opens only from a fresh tap, and the one that started the PDF is
     * used up by the time it is made. So there the first tap makes it and
     * the next one hands it over, as printing does (utils/pdf/printPdf.ts).
     */
    async download(isSample = false, button = isSample ? "sample" : "full") {
      if (this.saveReady === button && this.saveBlob) {
        // Straight from the tap: anything awaited first loses it.
        analyticsChat.pdfHandedOver(this.pdfFileType, this.pdfPlace);
        await openPreparedPdf(this.saveBlob, this.saveUrl, this.fileName);
        return true;
      }
      if (this.isLoading) return false;
      this.pdfFileType = isSample ? "pdf_sample" : this.fullFileType;
      const startedAt = performance.now();
      const blob = await this.buildPdf(isSample, button);
      if (!blob) return false;
      const durationMs = performance.now() - startedAt;
      if (isIOS()) {
        this.releaseSave();
        this.saveBlob = blob;
        this.saveUrl = URL.createObjectURL(blob);
        this.saveReady = button;
      } else {
        FileSaver.saveAs(blob, this.fileName);
      }
      // file_download fires when the build starts; this proves it finished
      const printed = this.chatView?.options;
      analyticsChat.pdfGenerated(
        this.pdfFileType,
        printed
          ? {
              style: printed.style,
              font: printed.font,
              paper: printed.paper,
              // what was printed: Pro parts only with full access
              pro: isPremiumDesign(printed),
              background:
                printed.wallpaper.kind === "pattern"
                  ? printed.wallpaper.pattern
                  : printed.wallpaper.kind,
              book: printed.book,
              customCover: hasCustomCover(printed),
              avatars: printed.avatars.length > 0,
              analysis: printed.analysis,
            }
          : undefined,
        {
          where: this.pdfPlace,
          durationMs,
          mode: this.court
            ? `${this.courtPeriod ? "excerpt" : "whole"}_${this.courtLanguage}`
            : undefined,
        },
      );
      return true;
    },
    /**
     * Prints the PDF the download would give: the whole chat with full
     * access, else the free preview. On iPhone, iPad and Safari the first
     * tap makes it and a second one opens it (utils/pdf/printPdf.ts).
     */
    async printPdf() {
      if (this.printReady && this.printBlob) {
        analyticsTools.pdfPrint(this.hasFullAccess, this.pdfPlace);
        await openPreparedPdf(this.printBlob, this.printUrl, this.fileName);
        return;
      }
      if (this.isLoading) return;
      const blob = await this.buildPdf(!this.hasFullAccess, "print");
      if (!blob) return;
      this.releasePrint();
      this.printUrl = URL.createObjectURL(blob);
      if (opensPdfInTab()) {
        this.printBlob = blob;
        this.printReady = true;
      } else {
        analyticsTools.pdfPrint(this.hasFullAccess, this.pdfPlace);
        printInFrame(this.printUrl);
      }
    },
    /** A PDF made for printing earlier, no longer what would be printed. */
    releasePrint() {
      removePrintFrame();
      if (this.printUrl) URL.revokeObjectURL(this.printUrl);
      this.printUrl = null;
      this.printBlob = null;
      this.printReady = false;
    },
    /** A PDF made for saving earlier, no longer what would be saved. */
    releaseSave() {
      if (this.saveUrl) URL.revokeObjectURL(this.saveUrl);
      this.saveUrl = null;
      this.saveBlob = null;
      this.saveReady = null;
    },
    /**
     * The analyzer's PDF: the WhatsApp to PDF tool's document in its default
     * look, with the person chosen on the analyzer on the right.
     */
    defaultView() {
      const chat = toRaw(this.chat);
      const locale = this.$i18n.locale;
      const options = {
        ...normalizeChatViewOptions(null, this.ego),
        paper: defaultPaper(),
      };
      const participants = Object.keys(chat.personColorMap || {});
      const facts = {
        participants,
        names: this.printedNames,
        title: chatTitleFor(participants, this.ego, this.printedNames),
        messages: filterChatMessages(chat.chatObject, options, participants),
        app: chatMessengerName(chat),
      };
      const context = {
        t: (key, params) => this.$t(key, params),
        locale,
        link: (path, campaign) => {
          const clean = `${this.baseUrl}${this.localePath(path)}`;
          return {
            url: `${clean}?utm_source=chat_pdf&utm_medium=pdf&utm_campaign=${campaign}`,
            text: clean.replace(/^https?:\/\//, ""),
          };
        },
        price: this.oneTimePrice,
      };
      return {
        options,
        title: facts.title,
        names: facts.names,
        locale,
        labels: (printed, total) =>
          chatPdfLabels(context, facts, options, printed, total),
      };
    },
    /**
     * The analyzer draws its PDF's charts once the download section comes
     * near the screen, so a click only has to take their picture.
     */
    warmAnalyticsWhenNear() {
      if (this.court || this.chatView) return;
      if (typeof IntersectionObserver === "undefined") return;
      this.warmObserver = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          this.warmObserver.disconnect();
          this.$refs.analyticsCapture?.warm(this.chartsChat);
        },
        { rootMargin: "600px 0px" },
      );
      this.warmObserver.observe(this.$el);
    },
    /** The analyzer's charts for its own PDF; see AnalyticsCapture.vue. */
    async captureAnalytics(options) {
      return (
        (await this.$refs.analyticsCapture?.capture({
          chat: this.chartsChat,
          background: resolveStyle(options).page,
        })) ?? []
      );
    },
    /** The tool picks the chat up from memory: no second upload. */
    handOverToTool() {
      this.sharedChat = {
        messages: toRaw(this.chat).chatObject,
        attachments: toRaw(this.attachments),
      };
      analyticsTools.ctaClick("pdf_download", "pdf_tool");
    },
    downloadSample() {
      const query = (this.$route && this.$route.query) || {};
      this.download(!("free" in query), "sample");
    },
    pdfErrorHandler(error) {
      console.error("PDF generation failed", error);
      analyticsChat.pdfFailed({
        where: this.pdfPlace,
        job: this.job,
        step: this.phase,
        reason: error?.name || "unknown",
      });
      this.$sentry?.captureException(error);
    },
  },
};
</script>

<style lang="scss" scoped>
.voice-card {
  padding: 1rem 1.1rem;
  border: 1px solid rgba(29, 29, 31, 0.1);
  border-radius: 14px;
  background: #fafafa;
}

.voice-card__icon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 999px;
  background: rgba(33, 166, 141, 0.12);
  color: #21a68d;
}

.voice-card__pro {
  display: inline-block;
  margin-left: 0.35rem;
  padding: 0.05rem 0.45rem;
  border-radius: 999px;
  background: #7c3aed;
  color: #ffffff;
  font-size: 0.65rem;
  font-weight: 700;
  vertical-align: middle;
}

/* A long option ("More accurate (249 MB)") narrows its select on a phone
   rather than run past the card. */
.voice-card__field {
  min-width: 0;
  max-width: 100%;
}

.voice-card__select {
  min-width: 0;
  max-width: 100%;
  padding: 0.25rem 0.5rem;
  border: 1px solid rgba(29, 29, 31, 0.2);
  border-radius: 8px;
  background: #ffffff;
  color: inherit;
  font-size: 0.875rem;
}

.pricing-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.5rem;
  text-align: center;
  border: 1px solid $wa-border;
  border-radius: $wa-radius-lg;
  background: $wa-surface-white;
}

/* The one we want sold: the subscription, cheaper in its first month. */
.pricing-card--featured {
  position: relative;
  border-color: $wa-accent;
  box-shadow: 0 10px 30px rgba(33, 166, 141, 0.12);
}

.pricing-card__ribbon,
.plan-option__badge {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 0.2rem 0.7rem;
  border-radius: 999px;
  background: $wa-accent;
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
}

/* The choices in the unlock dialog. */
.plan-option {
  position: relative;
  padding: 1.1rem 1.25rem;
  border: 1px solid $wa-border;
  border-radius: $wa-radius-lg;
}

.plan-option--featured {
  padding-top: 1.4rem;
  border: 2px solid $wa-accent;
  background: rgba(33, 166, 141, 0.04);
}

.plan-option__badge {
  left: 1.25rem;
  transform: translateY(-50%);
}

.pricing-card__title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: $wa-ink;
  /* "Subscription" is one word and wider than the card on its own. */
  overflow-wrap: anywhere;
}

.pricing-card__text {
  margin: 0.5rem 0 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: $wa-ink-muted;
}

.pricing-card__price {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  margin: 0.9rem 0 0;
  font-size: 1.1rem;
  font-weight: 700;
  color: $wa-ink;
}

.pricing-card__badge {
  padding: 0.1rem 0.35rem;
  border-radius: 5px;
  background: $c-red-dark;
  color: #ffffff;
  font-size: 0.7rem;
}

.pricing-card__was {
  font-size: 0.85rem;
  font-weight: 500;
  color: $wa-ink-faint;
}

.pricing-card__was--block {
  display: block;
  margin: 0.25rem 0 0;
}
</style>
