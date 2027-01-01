<template>
  <div>
    <LandingHero
      :breadcrumbs="[
        { label: 'WhatsAnalyze', to: localePath('/') },
        { label: 'Impressum' },
      ]"
      title="Impressum"
      subtitle="Imprint & privacy policy"
    />
    <section class="impressum-surface">
      <div class="impressum-surface__inner">
        <article class="impressum">
          <!-- The imprint, the purchase terms, the withdrawal information and
               the privacy policy are the legally binding German originals
               (§ 5 DDG, BGB, DSGVO); the other terms of service are in
               English. Say so, rather than leaving an English reader
               wondering why the page switched language. -->
          <p class="impressum__lang-note">{{ $t("impressumLanguageNote") }}</p>
          <nav class="impressum__toc" aria-label="Inhalt">
            <a href="#anbieter">Impressum</a>
            <a href="#haftungsausschluss">Haftungsausschluss</a>
            <a href="#kaeufe">Käufe und Abos</a>
            <a href="#widerruf">Widerrufsbelehrung</a>
            <a href="#terms">Terms and Conditions</a>
            <a href="#datenschutz">Datenschutzerklärung</a>
          </nav>
          <section id="anbieter" class="impressum__section">
            <h2>Angaben gemäß § 5 DDG</h2>
            <div class="impressum__card">
              <address class="impressum__address">
                <strong>WhatsAnalyze GbR</strong><br />
                c/o Spirit Four<br />
                Bavariafilmplatz 7, Gebäude 49<br />
                82031 Grünwald
              </address>
              <dl class="impressum__facts">
                <dt>Vertreten durch die Gesellschafter</dt>
                <dd>
                  Moritz Wolf, Sebastian Fellner, Paul Kehnel, Adrian Ruef
                </dd>
                <dt>E-Mail</dt>
                <dd>
                  <a href="mailto:info@whatsanalyze.com"
                    >info@whatsanalyze.com</a
                  >
                </dd>
                <!-- § 5 Abs. 1 Nr. 2 DDG asks for a second fast, direct way to
                     reach us besides e-mail. The site's "Write us" form (the
                     FeedbackDialog behind the floating tab) is that channel, so
                     the imprint opens it directly. -->
                <dt>Kontaktformular</dt>
                <dd>
                  <button
                    type="button"
                    class="impressum__contact-link"
                    @click="contactDialog = true"
                  >
                    Nachricht schreiben
                  </button>
                </dd>
              </dl>
            </div>
            <LazyFeedbackDialog
              v-if="contactDialog"
              @close="contactDialog = false"
            />
          </section>
          <section id="haftungsausschluss" class="impressum__section">
            <h2>Haftungsausschluss</h2>
            <h3>Haftung für Inhalte</h3>
            <p>
              Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt.
              Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte
              können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter
              sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten
              nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG
              sind wir als Diensteanbieter jedoch nicht verpflichtet,
              übermittelte oder gespeicherte fremde Informationen zu überwachen
              oder nach Umständen zu forschen, die auf eine rechtswidrige
              Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung
              der Nutzung von Informationen nach den allgemeinen Gesetzen
              bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch
              erst ab dem Zeitpunkt der Kenntnis einer konkreten
              Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden
              Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
            </p>
            <h3>Haftung für Links</h3>
            <p>
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf
              deren Inhalte wir keinen Einfluss haben. Deshalb können wir für
              diese fremden Inhalte auch keine Gewähr übernehmen. Für die
              Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
              oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten
              wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße
              überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der
              Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle
              der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer
              Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von
              Rechtsverletzungen werden wir derartige Links umgehend entfernen.
            </p>
            <h3>Urheberrecht</h3>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
              diesen Seiten unterliegen dem deutschen Urheberrecht. Die
              Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
              Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
              schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
              Downloads und Kopien dieser Seite sind nur für den privaten, nicht
              kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser
              Seite nicht vom Betreiber erstellt wurden, werden die
              Urheberrechte Dritter beachtet. Insbesondere werden Inhalte
              Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine
              Urheberrechtsverletzung aufmerksam werden, bitten wir um einen
              entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen
              werden wir derartige Inhalte umgehend entfernen.
            </p>
            <h3>Datenschutz</h3>
            <p>
              Die Nutzung unserer Webseite ist in der Regel ohne Angabe
              personenbezogener Daten möglich. Soweit auf unseren Seiten
              personenbezogene Daten (beispielsweise Name, Anschrift oder
              eMail-Adressen) erhoben werden, erfolgt dies, soweit möglich,
              stets auf freiwilliger Basis. Diese Daten werden ohne Ihre
              ausdrückliche Zustimmung nicht an Dritte weitergegeben.
            </p>
            <p>
              Wir weisen darauf hin, dass die Datenübertragung im Internet (z.B.
              bei der Kommunikation per E-Mail) Sicherheitslücken aufweisen
              kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch
              Dritte ist nicht möglich.
            </p>
            <p>
              Der Nutzung von im Rahmen der Impressumspflicht veröffentlichten
              Kontaktdaten durch Dritte zur Übersendung von nicht ausdrücklich
              angeforderter Werbung und Informationsmaterialien wird hiermit
              ausdrücklich widersprochen. Die Betreiber der Seiten behalten sich
              ausdrücklich rechtliche Schritte im Falle der unverlangten
              Zusendung von Werbeinformationen, etwa durch Spam-Mails, vor.
            </p>
            <h3>Google Analytics</h3>
            <p>
              Diese Website benutzt Google Analytics, einen Webanalysedienst der
              Google Inc. (''Google''). Google Analytics verwendet sog.
              ''Cookies'', Textdateien, die auf Ihrem Computer gespeichert
              werden und die eine Analyse der Benutzung der Website durch Sie
              ermöglicht. Die durch den Cookie erzeugten Informationen über Ihre
              Benutzung dieser Website (einschließlich Ihrer IP-Adresse) wird an
              einen Server von Google in den USA übertragen und dort
              gespeichert. Google wird diese Informationen benutzen, um Ihre
              Nutzung der Website auszuwerten, um Reports über die
              Websiteaktivitäten für die Websitebetreiber zusammenzustellen und
              um weitere mit der Websitenutzung und der Internetnutzung
              verbundene Dienstleistungen zu erbringen. Auch wird Google diese
              Informationen gegebenenfalls an Dritte übertragen, sofern dies
              gesetzlich vorgeschrieben oder soweit Dritte diese Daten im
              Auftrag von Google verarbeiten. Google wird in keinem Fall Ihre
              IP-Adresse mit anderen Daten der Google in Verbindung bringen. Sie
              können die Installation der Cookies durch eine entsprechende
              Einstellung Ihrer Browser Software verhindern; wir weisen Sie
              jedoch darauf hin, dass Sie in diesem Fall gegebenenfalls nicht
              sämtliche Funktionen dieser Website voll umfänglich nutzen können.
              Durch die Nutzung dieser Website erklären Sie sich mit der
              Bearbeitung der über Sie erhobenen Daten durch Google in der zuvor
              beschriebenen Art und Weise und zu dem zuvor benannten Zweck
              einverstanden.
            </p>
          </section>
          <!-- The terms for what is sold here, and the withdrawal information:
               German is binding, the English below each is a translation. -->
          <section id="kaeufe" class="impressum__section">
            <div lang="de" dir="ltr">
              <h2>Käufe und Abos</h2>
              <h3>Vertragspartner</h3>
              <p>
                Verkäufer und Anbieter von WhatsAnalyze Pro, WhatsAnalyze Ultra
                und dem PDF-Export ist die WhatsAnalyze GbR (siehe
                <a href="#anbieter">Impressum</a>).
              </p>
              <h3>Bezahlung</h3>
              <p>Die Zahlung wickelt Stripe für uns ab.</p>
              <h3>Preise</h3>
              <p>
                Es gilt der Preis, der vor dem Kauf angezeigt wird. Er ist ein
                Endpreis. Als Kleinunternehmer nach §&nbsp;19 UStG weisen wir
                keine Umsatzsteuer aus.
              </p>
              <h3>Vertragsschluss</h3>
              <p>
                Der Vertrag kommt zustande, wenn Sie auf der Bezahlseite den
                Kauf abschließen und die Zahlung bestätigt ist. Danach schalten
                wir die Leistung sofort frei.
              </p>
              <h3>Monatsabo</h3>
              <p>
                Das Abo verlängert sich jeweils um einen Monat, bis Sie
                kündigen. Ein reduzierter erster Monat gilt nur für die erste
                Zahlung, danach gilt der reguläre Monatspreis.
              </p>
              <h3>Jahresabo</h3>
              <p>
                Sie zahlen ein Jahr im Voraus. Danach läuft der Vertrag zum dann
                angezeigten Monatspreis monatlich weiter und ist jederzeit zum
                Ende des laufenden Monats kündbar.
              </p>
              <h3>Kündigung</h3>
              <p>
                Sie können jederzeit zum Ende des bezahlten Zeitraums kündigen:
                auf whatsanalyze.com ohne Anmeldung über
                <NuxtLink to="/de/cancel/">„Verträge hier kündigen“</NuxtLink>
                (unten auf jeder Seite), mit Anmeldung unter
                <NuxtLink to="/de/subscribe/">„Abo verwalten“</NuxtLink> oder
                per E-Mail an
                <a :href="`mailto:${SELLER_EMAIL}`">{{ SELLER_EMAIL }}</a
                >.
              </p>
              <h3>Wechsel von Pro zu Ultra</h3>
              <p>
                Das Pro-Abo endet mit dem bereits bezahlten Monat und verlängert
                sich nicht.
              </p>
              <h3>Gesetzliche Rechte</h3>
              <p>
                Ihr Widerrufsrecht und die gesetzlichen Rechte bei Mängeln
                digitaler Produkte (§§ 327 ff. BGB) bleiben unberührt.
              </p>
              <h3>Recht</h3>
              <p>
                Es gilt deutsches Recht. Zwingende Verbraucherrechte des Landes,
                in dem Sie leben, bleiben bestehen.
              </p>
            </div>

            <div lang="en" dir="ltr" class="impressum__translation">
              <h2>Purchases and subscriptions</h2>
              <p class="impressum__translation-note">
                Translation. The German text above is binding.
              </p>
              <h3>Contracting party</h3>
              <p>
                WhatsAnalyze GbR is the seller and provider of WhatsAnalyze Pro,
                WhatsAnalyze Ultra and the PDF export (see the
                <a href="#anbieter">imprint</a>).
              </p>
              <h3>Payment</h3>
              <p>Stripe processes the payment for us.</p>
              <h3>Prices</h3>
              <p>
                The price shown before the purchase applies. It is the final
                price. As a small business under §&nbsp;19 UStG (German VAT
                Act), we don't show VAT.
              </p>
              <h3>Conclusion of the contract</h3>
              <p>
                The contract is concluded when you complete the purchase on the
                payment page and the payment is confirmed. We then unlock what
                you bought right away.
              </p>
              <h3>Monthly subscription</h3>
              <p>
                The subscription renews by one month at a time until you cancel.
                A reduced first month applies to the first payment only; after
                that, the regular monthly price applies.
              </p>
              <h3>Yearly subscription</h3>
              <p>
                You pay one year in advance. After that, the contract continues
                monthly at the monthly price shown at that time and can be
                cancelled at any time to the end of the current month.
              </p>
              <h3>Cancellation</h3>
              <p>
                You can cancel at any time to the end of the period you paid
                for: on whatsanalyze.com without logging in through
                <NuxtLink to="/cancel/">“Cancel contracts here”</NuxtLink> (at
                the bottom of every page), logged in under
                <NuxtLink to="/subscribe/">“Manage Subscription”</NuxtLink> or
                by email to
                <a :href="`mailto:${SELLER_EMAIL}`">{{ SELLER_EMAIL }}</a
                >.
              </p>
              <h3>Moving from Pro to Ultra</h3>
              <p>
                The Pro subscription ends with the month already paid for and
                does not renew.
              </p>
              <h3>Statutory rights</h3>
              <p>
                Your right of withdrawal and your statutory rights in case of
                defects in digital products (§§ 327 ff. BGB, German Civil Code)
                remain unaffected.
              </p>
              <h3>Law</h3>
              <p>
                German law applies. Mandatory consumer rights of the country in
                which you live remain in place.
              </p>
            </div>
          </section>
          <section id="widerruf" class="impressum__section">
            <div
              v-for="info in withdrawalInfos"
              :key="info.lang"
              :lang="info.lang"
              dir="ltr"
              :class="{ impressum__translation: info.lang === 'en' }"
            >
              <h2>{{ info.title }}</h2>
              <p v-if="info.lang === 'en'" class="impressum__translation-note">
                Translation. The German text above is binding.
              </p>
              <template
                v-for="{ heading, paragraphs } in info.sections"
                :key="heading"
              >
                <h3>{{ heading }}</h3>
                <p v-for="paragraph in paragraphs" :key="paragraph">
                  <!-- The one address in the text, as a link. -->
                  <template
                    v-for="(part, i) in paragraph.split(info.url)"
                    :key="i"
                    ><NuxtLink v-if="i" :to="info.path">{{ info.url }}</NuxtLink
                    >{{ part }}</template
                  >
                </p>
              </template>
              <p>
                <NuxtLink :to="info.path" class="impressum__withdraw">{{
                  info.lang === "de"
                    ? "Vertrag widerrufen"
                    : "Withdraw from contract here"
                }}</NuxtLink>
              </p>
              <h3>{{ info.form.title }}</h3>
              <p>{{ info.form.hint }}</p>
              <ul>
                <li v-for="line in info.form.lines" :key="line">{{ line }}</li>
              </ul>
              <p>{{ info.form.footnote }}</p>
            </div>
          </section>
          <section id="terms" class="impressum__section" lang="en">
            <h2>Terms and Conditions</h2>

            <p>Welcome to whatsanalyze.com!</p>

            <p>
              These terms and conditions outline the rules and regulations for
              the use of WhatsAnalyze's website, located at whatsanalyze.com.
            </p>

            <p>
              By accessing this website we assume you accept these terms and
              conditions. Do not continue to use whatsanalyze.com if you do not
              agree to take all of the terms and conditions stated on this page.
            </p>

            <p>
              The following terminology applies to these Terms and Conditions,
              Privacy Statement and Disclaimer Notice and all Agreements:
              "Client", "You" and "Your" refers to you, the person log on this
              website and compliant to the Company’s terms and conditions. "The
              Company", "Ourselves", "We", "Our" and "Us", refers to our
              Company. "Party", "Parties", or "Us", refers to both the Client
              and ourselves. All terms refer to the offer, acceptance and
              consideration of payment necessary to undertake the process of our
              assistance to the Client in the most appropriate manner for the
              express purpose of meeting the Client’s needs in respect of
              provision of the Company’s stated services, in accordance with and
              subject to German law. Mandatory consumer rights of the country in
              which you live remain in place. Any use of the above terminology
              or other words in the singular, plural, capitalization and/or
              he/she or they, are taken as interchangeable and therefore as
              referring to same.
            </p>

            <h3>Cookies</h3>

            <p>
              We employ the use of cookies. By accessing whatsanalyze.com, you
              agreed to use cookies in agreement with the Whatsanalyze's Privacy
              Policy.
            </p>

            <p>
              Most interactive websites use cookies to let us retrieve the
              user’s details for each visit. Cookies are used by our website to
              enable the functionality of certain areas to make it easier for
              people visiting our website. Some of our affiliate/advertising
              partners may also use cookies.
            </p>

            <h3>License</h3>

            <p>
              Unless otherwise stated, Whatsanalyze and/or its licensors own the
              intellectual property rights for all material on whatsanalyze.com.
              All intellectual property rights are reserved. You may access this
              from whatsanalyze.com for your own personal use subjected to
              restrictions set in these terms and conditions.
            </p>

            <p>You must not:</p>
            <ul>
              <li>Republish material from whatsanalyze.com</li>
              <li>Sell, rent or sub-license material from whatsanalyze.com</li>
              <li>
                Reproduce, duplicate or copy material from whatsanalyze.com
              </li>
              <li>Redistribute content from whatsanalyze.com</li>
            </ul>

            <p>
              This Agreement shall begin on the date hereof. Our Terms and
              Conditions were created with the help of the
              <a href="https://www.termsandconditionsgenerator.com"
                >Terms And Conditions Generator</a
              >
              and the
              <a href="https://www.generateprivacypolicy.com"
                >Privacy Policy Generator</a
              >.
            </p>

            <p>
              Parts of this website offer an opportunity for users to post and
              exchange opinions and information in certain areas of the website.
              Whatsanalyze does not filter, edit, publish or review Comments
              prior to their presence on the website. Comments do not reflect
              the views and opinions of Whatsanalyze,its agents and/or
              affiliates. Comments reflect the views and opinions of the person
              who post their views and opinions. To the extent permitted by
              applicable laws, Whatsanalyze shall not be liable for the Comments
              or for any liability, damages or expenses caused and/or suffered
              as a result of any use of and/or posting of and/or appearance of
              the Comments on this website.
            </p>

            <p>
              Whatsanalyze reserves the right to monitor all Comments and to
              remove any Comments which can be considered inappropriate,
              offensive or causes breach of these Terms and Conditions.
            </p>

            <p>You warrant and represent that:</p>

            <ul>
              <li>
                You are entitled to post the Comments on our website and have
                all necessary licenses and consents to do so;
              </li>
              <li>
                The Comments do not invade any intellectual property right,
                including without limitation copyright, patent or trademark of
                any third party;
              </li>
              <li>
                The Comments do not contain any defamatory, libelous, offensive,
                indecent or otherwise unlawful material which is an invasion of
                privacy
              </li>
              <li>
                The Comments will not be used to solicit or promote business or
                custom or present commercial activities or unlawful activity.
              </li>
            </ul>

            <p>
              You hereby grant Whatsanalyze a non-exclusive license to use,
              reproduce, edit and authorize others to use, reproduce and edit
              any of your Comments in any and all forms, formats or media.
            </p>

            <h3>Hyperlinking to our Content</h3>

            <p>
              The following organizations may link to our Website without prior
              written approval:
            </p>

            <ul>
              <li>Government agencies;</li>
              <li>Search engines;</li>
              <li>News organizations;</li>
              <li>
                Online directory distributors may link to our Website in the
                same manner as they hyperlink to the Websites of other listed
                businesses; and
              </li>
              <li>
                System wide Accredited Businesses except soliciting non-profit
                organizations, charity shopping malls, and charity fundraising
                groups which may not hyperlink to our Web site.
              </li>
            </ul>

            <p>
              These organizations may link to our home page, to publications or
              to other Website information so long as the link: (a) is not in
              any way deceptive; (b) does not falsely imply sponsorship,
              endorsement or approval of the linking party and its products
              and/or services; and (c) fits within the context of the linking
              party’s site.
            </p>

            <p>
              We may consider and approve other link requests from the following
              types of organizations:
            </p>

            <ul>
              <li>
                commonly-known consumer and/or business information sources;
              </li>
              <li>dot.com community sites;</li>
              <li>associations or other groups representing charities;</li>
              <li>online directory distributors;</li>
              <li>internet portals;</li>
              <li>accounting, law and consulting firms; and</li>
              <li>educational institutions and trade associations.</li>
            </ul>

            <p>
              We will approve link requests from these organizations if we
              decide that: (a) the link would not make us look unfavorably to
              ourselves or to our accredited businesses; (b) the organization
              does not have any negative records with us; (c) the benefit to us
              from the visibility of the hyperlink compensates the absence of
              Whatsanalyze; and (d) the link is in the context of general
              resource information.
            </p>

            <p>
              These organizations may link to our home page so long as the link:
              (a) is not in any way deceptive; (b) does not falsely imply
              sponsorship, endorsement or approval of the linking party and its
              products or services; and (c) fits within the context of the
              linking party’s site.
            </p>

            <p>
              If you are one of the organizations listed in paragraph 2 above
              and are interested in linking to our website, you must inform us
              by sending an e-mail to Whatsanalyze. Please include your name,
              your organization name, contact information as well as the URL of
              your site, a list of any URLs from which you intend to link to our
              Website, and a list of the URLs on our site to which you would
              like to link. Wait 2-3 weeks for a response.
            </p>

            <p>
              Approved organizations may hyperlink to our Website as follows:
            </p>

            <ul>
              <li>By use of our corporate name; or</li>
              <li>
                By use of the uniform resource locator being linked to; or
              </li>
              <li>
                By use of any other description of our Website being linked to
                that makes sense within the context and format of content on the
                linking party’s site.
              </li>
            </ul>

            <p>
              No use of Whatsanalyze's logo or other artwork will be allowed for
              linking absent a trademark license agreement.
            </p>

            <h3>iFrames</h3>

            <p>
              Without prior approval and written permission, you may not create
              frames around our Webpages that alter in any way the visual
              presentation or appearance of our Website.
            </p>

            <h3>Content Liability</h3>

            <p>
              We shall not be hold responsible for any content that appears on
              your Website. You agree to protect and defend us against all
              claims that is rising on your Website. No link(s) should appear on
              any Website that may be interpreted as libelous, obscene or
              criminal, or which infringes, otherwise violates, or advocates the
              infringement or other violation of, any third party rights.
            </p>

            <h3>Your Privacy</h3>

            <p>Please read Privacy Policy</p>

            <h3>Reservation of Rights</h3>

            <p>
              We reserve the right to request that you remove all links or any
              particular link to our Website. You approve to immediately remove
              all links to our Website upon request. We also reserve the right
              to amen these terms and conditions and it’s linking policy at any
              time. By continuously linking to our Website, you agree to be
              bound to and follow these linking terms and conditions.
            </p>

            <h3>Removal of links from our website</h3>

            <p>
              If you find any link on our Website that is offensive for any
              reason, you are free to contact and inform us any moment. We will
              consider requests to remove links but we are not obligated to or
              so or to respond to you directly.
            </p>

            <p>
              We do not ensure that the information on this website is correct,
              we do not warrant its completeness or accuracy; nor do we promise
              to ensure that the website remains available or that the material
              on the website is kept up to date.
            </p>

            <h3>Disclaimer</h3>

            <p>
              To the maximum extent permitted by applicable law, we exclude all
              representations, warranties and conditions relating to our website
              and the use of this website. Nothing in this disclaimer will:
            </p>

            <ul>
              <li>
                limit or exclude our or your liability for death or personal
                injury;
              </li>
              <li>
                limit or exclude our or your liability for fraud or fraudulent
                misrepresentation;
              </li>
              <li>
                limit any of our or your liabilities in any way that is not
                permitted under applicable law; or
              </li>
              <li>
                exclude any of our or your liabilities that may not be excluded
                under applicable law.
              </li>
            </ul>

            <p>
              The limitations and prohibitions of liability set in this Section
              and elsewhere in this disclaimer: (a) are subject to the preceding
              paragraph; and (b) govern all liabilities arising under the
              disclaimer, including liabilities arising in contract, in tort and
              for breach of statutory duty.
            </p>

            <p>
              As long as the website and the information and services on the
              website are provided free of charge, we will not be liable for any
              loss or damage of any nature.
            </p>
          </section>
          <section id="datenschutz" class="impressum__section">
            <h2>Datenschutzerklärung</h2>
            <p>
              Verantwortlicher im Sinne der Datenschutzgesetze, insbesondere der
              EU-Datenschutzgrundverordnung (DSGVO), ist:
            </p>
            <div class="impressum__card">
              <address class="impressum__address">
                <strong>WhatsAnalyze GbR</strong><br />
                c/o Spirit Four<br />
                Bavariafilmplatz 7, Gebäude 49<br />
                82031 Grünwald
              </address>
              <dl class="impressum__facts">
                <dt>Vertreten durch die Gesellschafter</dt>
                <dd>
                  Moritz Wolf, Sebastian Fellner, Paul Kehnel, Adrian Ruef
                </dd>
                <dt>E-Mail</dt>
                <dd>
                  <a href="mailto:info@whatsanalyze.com"
                    >info@whatsanalyze.com</a
                  >
                </dd>
              </dl>
            </div>
            <h3>Ihre Betroffenenrechte</h3>
            <p>
              Unter den angegebenen Kontaktdaten unseres Datenschutzbeauftragten
              können Sie jederzeit folgende Rechte ausüben:
            </p>
            <ul>
              <li>
                Auskunft über Ihre bei uns gespeicherten Daten und deren
                Verarbeitung (Art. 15 DSGVO),
              </li>
              <li>
                Berichtigung unrichtiger personenbezogener Daten (Art. 16
                DSGVO),
              </li>
              <li>
                Löschung Ihrer bei uns gespeicherten Daten (Art. 17 DSGVO),
              </li>
              <li>
                Einschränkung der Datenverarbeitung, sofern wir Ihre Daten
                aufgrund gesetzlicher Pflichten noch nicht löschen dürfen (Art.
                18 DSGVO),
              </li>
              <li>
                Widerspruch gegen die Verarbeitung Ihrer Daten bei uns (Art. 21
                DSGVO) und
              </li>
              <li>
                Datenübertragbarkeit, sofern Sie in die Datenverarbeitung
                eingewilligt haben oder einen Vertrag mit uns abgeschlossen
                haben (Art. 20 DSGVO).
              </li>
            </ul>
            <p>
              Sofern Sie uns eine Einwilligung erteilt haben, können Sie diese
              jederzeit mit Wirkung für die Zukunft widerrufen.
            </p>
            <p>
              Sie können sich jederzeit mit einer Beschwerde an eine
              Aufsichtsbehörde wenden, z. B. an die zuständige Aufsichtsbehörde
              des Bundeslands Ihres Wohnsitzes oder an die für uns als
              verantwortliche Stelle zuständige Behörde.
            </p>
            <p>
              Eine Liste der Aufsichtsbehörden (für den nichtöffentlichen
              Bereich) mit Anschrift finden Sie unter:
              <a
                href="https://www.bfdi.bund.de/DE/Infothek/Anschriften_Links/anschriften_links-node.html"
                target="_blank"
                rel="nofollow noopener"
                >https://www.bfdi.bund.de/DE/Infothek/Anschriften_Links/anschriften_links-node.html</a
              >.
            </p>
            <h3>
              Erfassung allgemeiner Informationen beim Besuch unserer Website
            </h3>
            <h4>Art und Zweck der Verarbeitung:</h4>
            <p>
              Wenn Sie auf unsere Website zugreifen, d.h., wenn Sie sich nicht
              registrieren oder anderweitig Informationen übermitteln, werden
              automatisch Informationen allgemeiner Natur erfasst. Diese
              Informationen (Server-Logfiles) beinhalten etwa die Art des
              Webbrowsers, das verwendete Betriebssystem, den Domainnamen Ihres
              Internet-Service-Providers, Ihre IP-Adresse und ähnliches.
            </p>
            <p>Sie werden insbesondere zu folgenden Zwecken verarbeitet:</p>
            <ul>
              <li>
                Sicherstellung eines problemlosen Verbindungsaufbaus der
                Website,
              </li>
              <li>
                Sicherstellung einer reibungslosen Nutzung unserer Website,
              </li>
              <li>Auswertung der Systemsicherheit und -stabilität sowie</li>
              <li>zur Optimierung unserer Website.</li>
            </ul>
            <p>
              Wir verwenden Ihre Daten nicht, um Rückschlüsse auf Ihre Person zu
              ziehen. Informationen dieser Art werden von uns ggfs. anonymisiert
              statistisch ausgewertet, um unseren Internetauftritt und die
              dahinterstehende Technik zu optimieren.
            </p>
            <h4>Rechtsgrundlage und berechtigtes Interesse:</h4>
            <p>
              Die Verarbeitung erfolgt gemäß Art. 6 Abs. 1 lit. f DSGVO auf
              Basis unseres berechtigten Interesses an der Verbesserung der
              Stabilität und Funktionalität unserer Website.
            </p>
            <h4>Empfänger:</h4>
            <p>
              Empfänger der Daten sind ggf. technische Dienstleister, die für
              den Betrieb und die Wartung unserer Webseite als
              Auftragsverarbeiter tätig werden.
            </p>
            <h4>Drittlandtransfer:</h4>
            <p>
              Die erhobenen Daten werden ggfs. in folgende Drittländer
              übertragen:
            </p>
            <p>USA</p>
            <p>Folgende Datenschutzgarantien liegen vor:</p>
            <p>
              Angemessenheitsbeschluss EU-Kommission<br />Standard-Vertragsklauseln<br />Binding
              Corporate Rules
            </p>
            <h4>Speicherdauer:</h4>
            <p>
              Die Daten werden gelöscht, sobald diese für den Zweck der Erhebung
              nicht mehr erforderlich sind. Dies ist für die Daten, die der
              Bereitstellung der Website dienen, grundsätzlich der Fall, wenn
              die jeweilige Sitzung beendet ist.
            </p>
            <p>
              Im Falle der Speicherung der Daten in Logfiles ist dies nach
              spätestens 14 Tagen der Fall. Eine darüberhinausgehende
              Speicherung ist möglich. In diesem Fall werden die IP-Adressen der
              Nutzer anonymisiert, sodass eine Zuordnung des aufrufenden Clients
              nicht mehr möglich ist.
            </p>
            <h4>Bereitstellung vorgeschrieben oder erforderlich:</h4>
            <p>
              Die Bereitstellung der vorgenannten personenbezogenen Daten ist
              weder gesetzlich noch vertraglich vorgeschrieben. Ohne die
              IP-Adresse ist jedoch der Dienst und die Funktionsfähigkeit
              unserer Website nicht gewährleistet. Zudem können einzelne Dienste
              und Services nicht verfügbar oder eingeschränkt sein. Aus diesem
              Grund ist ein Widerspruch ausgeschlossen.
            </p>
            <h4>Drittlandtransfer:</h4>
            <p>
              Die erhobenen Daten werden ggfs. in folgende Drittländer
              übertragen:
            </p>
            <p>USA</p>
            <p>Folgende Datenschutzgarantien liegen vor:</p>
            <p>
              Angemessenheitsbeschluss EU-Kommission<br />Standard-Vertragsklauseln<br />Binding
              Corporate Rules
            </p>
            <!-- Saved chats (docs/saved-chats.md). Drafted with the feature;
               legally binding text, so it needs a legal review. -->
            <h3 id="gespeicherte-chats">Gespeicherte Chats auf Ihrem Gerät</h3>
            <h4>Art und Zweck der Verarbeitung:</h4>
            <p>
              Einen WhatsApp-Chat-Export, den Sie hochladen, verarbeitet unsere
              Website ausschließlich in Ihrem Browser. Damit Sie später ohne
              erneutes Hochladen zu Ihrem Chat zurückkehren können, speichert
              die Website ihn standardmäßig im lokalen Speicher Ihres Browsers
              (IndexedDB) auf Ihrem Gerät. Direkt nach dem Hochladen weist ein
              Hinweis darauf hin („Auf diesem Gerät gespeichert“), und mit
              „Nicht behalten“ können Sie die Speicherung sofort rückgängig
              machen.
            </p>
            <p>Gespeichert werden:</p>
            <ul>
              <li>
                die Nachrichten des Chats mit Datum, Uhrzeit und Absender;
                Mediendateien werden nicht gespeichert, nur ihre Dateinamen,
              </li>
              <li>
                Name, Teilnehmer, Zeitraum und Umfang des Chats sowie Name,
                Größe und Prüfsumme (SHA-256) der hochgeladenen Exportdatei,
              </li>
              <li>
                wann der Chat gespeichert und zuletzt geöffnet wurde und in
                welchem Werkzeug,
              </li>
              <li>
                sofern Sie diese Funktionen nutzen: KI-Auswertungen,
                Coach-Gespräche und welche Person im Chat Sie sind,
              </li>
              <li>
                Ihre Einstellung, ob nicht geöffnete Chats nach 90 Tagen
                gelöscht werden sollen.
              </li>
            </ul>
            <p>
              Diese Daten verlassen Ihr Gerät nicht. Sie werden weder an uns
              noch an Dritte übertragen und nicht auf unseren Servern
              gespeichert; wir haben keinen Zugriff darauf. Wer diesen Browser
              auf Ihrem Gerät benutzt, kann die gespeicherten Chats jedoch
              öffnen. In einem privaten Fenster speichern die meisten Browser
              sie nur, bis das Fenster geschlossen wird.
            </p>
            <p>
              Getrennt davon merkt sich die Website im lokalen Speicher Ihres
              Browsers, ob die KI-Auswertung auf Ihrem Gerät in diesem Browser
              fehlgeschlagen ist, um Ihnen beim nächsten Mal gleich eine
              funktionierende Alternative anzubieten. Diese Angabe enthält keine
              Inhalte Ihrer Chats.
            </p>
            <h4>Rechtsgrundlage:</h4>
            <p>
              Das Speichern auf Ihrem Endgerät ist unbedingt erforderlich, um
              die von Ihnen ausdrücklich gewünschte Funktion bereitzustellen,
              Ihren Chat später fortzusetzen (§ 25 Abs. 2 Nr. 2 TDDDG). Soweit
              dabei personenbezogene Daten verarbeitet werden, erfolgt dies auf
              Grundlage unseres berechtigten Interesses, Ihnen diese Funktion
              anzubieten (Art. 6 Abs. 1 lit. f DSGVO), dem Sie jederzeit mit
              „Nicht behalten“ oder „Vergessen“ widersprechen können.
            </p>
            <h4>Empfänger:</h4>
            <p>Keine. Die Daten bleiben auf Ihrem Gerät.</p>
            <h4>Speicherdauer und Löschung:</h4>
            <p>
              Die Daten bleiben gespeichert, bis Sie sie löschen. Dafür haben
              Sie folgende Möglichkeiten:
            </p>
            <ul>
              <li>„Nicht behalten“ direkt unter dem Upload-Feld,</li>
              <li>„Vergessen“ bei jedem Chat in „Deine Chats“,</li>
              <li>
                „Diesen Chat vergessen“ oder „Alles vergessen“ im Bereich „Auf
                diesem Gerät gespeichert“; „Alles vergessen“ löscht die gesamte
                Datenbank,
              </li>
              <li>
                die Einstellung „Chats vergessen, die 90 Tage nicht geöffnet
                wurden“: Ist sie eingeschaltet, werden solche Chats beim
                nächsten Besuch der Website gelöscht,
              </li>
              <li>
                das Löschen der Websitedaten in den Einstellungen Ihres
                Browsers.
              </li>
            </ul>
            <p>
              Browser können gespeicherte Daten auch selbst löschen, etwa wenn
              der Speicherplatz knapp wird oder die Website längere Zeit nicht
              besucht wurde.
            </p>
            <h4>Sicherungsdatei:</h4>
            <p>
              Auf Wunsch können Sie alle gespeicherten Chats als Sicherungsdatei
              herunterladen. Die Datei ist nicht verschlüsselt und enthält Ihre
              Chats; sie wird dort gespeichert, wo Sie sie ablegen, und von uns
              weder empfangen noch gespeichert.
            </p>
            <h4>Bereitstellung vorgeschrieben oder erforderlich:</h4>
            <p>
              Die Speicherung ist weder gesetzlich noch vertraglich
              vorgeschrieben. Ohne sie funktioniert die Website wie zuvor; der
              Chat bleibt dann nur geöffnet, bis Sie den Tab schließen.
            </p>
            <h3>Technisch nicht notwendige Cookies</h3>
            <p>
              Des Weiteren setzen wir Cookies ein, um das Angebot auf unserer
              Website besser auf die Interessen unserer Besucher abzustimmen
              oder auf Basis statistischer Auswertungen allgemein zu verbessern.
            </p>
            <p>
              Welche Anbieter Cookies setzen, entnehmen Sie bitte den unten
              aufgeführten Informationen zu den eingesetzten Darstellungs-,
              Tracking-, Remarketing- und Webanalyse-Technologien.
            </p>
            <h4>Rechtsgrundlage:</h4>
            <p>
              Rechtsgrundlage für diese Verarbeitungen ist jeweils Ihre
              Einwilligung, Art. 6 Abs. 1 lit. a DSGVO.
            </p>
            <h4>Empfänger:</h4>
            <p>
              Empfänger der Daten sind ggf. technische Dienstleister, die für
              den Betrieb und die Wartung unserer Website als
              Auftragsverarbeiter tätig werden.
            </p>
            <p>
              Weitere Empfänger entnehmen Sie bitte den unten aufgeführten
              Informationen zu den eingesetzten Darstellungs-, Tracking-,
              Remarketing- und Webanalyse-Technologien.
            </p>
            <h4>Drittlandtransfer:</h4>
            <p>
              Informationen hierzu entnehmen Sie bitte aus den Auflistungen der
              einzelnen Darstellungs-, Tracking-, Remarketing- und
              Webanalyse-Anbietern.
            </p>
            <h4>Bereitstellung vorgeschrieben oder erforderlich:</h4>
            <p>
              Natürlich können Sie unsere Website grundsätzlich auch ohne
              Cookies betrachten. Webbrowser sind regelmäßig so eingestellt,
              dass sie Cookies akzeptieren. Im Allgemeinen können Sie die
              Verwendung von Cookies jederzeit über die Einstellungen Ihres
              Browsers deaktivieren (siehe Widerruf der Einwilligung).
            </p>
            <p>
              Bitte beachten Sie, dass einzelne Funktionen unserer Website
              möglicherweise nicht funktionieren, wenn Sie die Verwendung von
              Cookies deaktiviert haben.
            </p>
            <h4>Widerruf der Einwilligung:</h4>
            <p>
              Sie können Ihre Einwilligung jederzeit über unser
              Cookie-Consent-Tool widerrufen.
            </p>
            <h4>Profiling:</h4>
            <p>
              Inwiefern wir das Verhalten von Websitebesuchern mit
              pseudonymisierten Nutzerprofilen analysieren, entnehmen Sie bitte
              den unten aufgeführten Informationen zu den eingesetzten
              Darstellungs-, Tracking-, Remarketing- und
              Webanalyse-Technologien.
            </p>
            <h3>Erbringung kostenpflichtiger Leistungen</h3>
            <h4>Art und Zweck der Verarbeitung:</h4>
            <p>
              Zur Erbringung kostenpflichtiger Leistungen werden von uns
              zusätzliche Daten erfragt, wie z.B. Zahlungsangaben, um Ihre
              Bestellung ausführen zu können.
            </p>
            <h4>Rechtsgrundlage:</h4>
            <p>
              Die Verarbeitung der Daten, die für den Abschluss des Vertrages
              erforderlich ist, basiert auf Art. 6 Abs. 1 lit. b DSGVO.
            </p>
            <h4>Empfänger:</h4>
            <p>Empfänger der Daten sind ggf. Auftragsverarbeiter.</p>
            <h4>Drittlandtransfer:</h4>
            <p>
              Die erhobenen Daten werden ggfs. in folgende Drittländer
              übertragen:
            </p>
            <p>USA</p>
            <p>Folgende Datenschutzgarantien liegen vor:</p>
            <p>
              Angemessenheitsbeschluss EU-Kommission<br />Standard-Vertragsklauseln<br />Binding
              Corporate Rules
            </p>
            <h4>Speicherdauer:</h4>
            <p>
              Wir speichern diese Daten in unseren Systemen bis die gesetzlichen
              Aufbewahrungsfristen abgelaufen sind. Diese betragen grundsätzlich
              6 oder 10 Jahre aus Gründen der ordnungsmäßigen Buchführung und
              steuerrechtlichen Anforderungen.
            </p>
            <h4>Bereitstellung vorgeschrieben oder erforderlich:</h4>
            <p>
              Die Bereitstellung Ihrer personenbezogenen Daten erfolgt
              freiwillig. Ohne die Bereitstellung Ihrer personenbezogenen Daten
              können wir Ihnen keinen Zugang auf unsere angebotenen Inhalte und
              Leistungen gewähren.
            </p>
            <h3>Newsletter</h3>
            <h4>Art und Zweck der Verarbeitung:</h4>
            <p>
              Für die Zustellung unseres Newsletters erheben wir
              personenbezogene Daten, die über eine Eingabemaske an uns
              übermittelt werden.
            </p>
            <p>
              Für eine wirksame Registrierung benötigen wir eine valide
              E-Mail-Adresse. Um zu überprüfen, dass eine Anmeldung tatsächlich
              durch den Inhaber einer E-Mail-Adresse erfolgt, setzen wir das
              „Double-Opt-in“-Verfahren ein. Hierzu protokollieren wir die
              Anmeldung zum Newsletter, den Versand einer Bestätigungsmail und
              den Eingang der hiermit angeforderten Antwort. Weitere Daten
              werden nicht erhoben.
            </p>
            <h4>Rechtsgrundlage:</h4>
            <p>
              Auf Grundlage Ihrer ausdrücklich erteilten Einwilligung (Art. 6
              Abs. 1 lit. a DSGVO), übersenden wir Ihnen regelmäßig unseren
              Newsletter bzw. vergleichbare Informationen per E-Mail an Ihre
              angegebene E-Mail-Adresse.
            </p>
            <p>
              Die Einwilligung zur Speicherung Ihrer persönlichen Daten und
              ihrer Nutzung für den Newsletterversand können Sie jederzeit mit
              Wirkung für die Zukunft widerrufen. In jedem Newsletter findet
              sich dazu ein entsprechender Link. Außerdem können Sie sich
              jederzeit auch direkt auf dieser Website abmelden oder uns Ihren
              Widerruf über die am Ende dieser Datenschutzhinweise angegebene
              Kontaktmöglichkeit mitteilen.
            </p>
            <h4>Empfänger:</h4>
            <p>Empfänger der Daten sind ggf. Auftragsverarbeiter.</p>
            <h4>Drittlandtransfer:</h4>
            <p>
              Die erhobenen Daten werden ggfs. in folgende Drittländer
              übertragen:
            </p>
            <p>USA</p>
            <p>Folgende Datenschutzgarantien liegen vor:</p>
            <p>
              Angemessenheitsbeschluss EU-Kommission<br />Standard-Vertragsklauseln<br />Binding
              Corporate Rules
            </p>
            <h4>Speicherdauer:</h4>
            <p>
              Die Daten werden in diesem Zusammenhang nur verarbeitet, solange
              die entsprechende Einwilligung vorliegt. Danach werden sie
              gelöscht.
            </p>
            <h4>Bereitstellung vorgeschrieben oder erforderlich:</h4>
            <p>
              Die Bereitstellung Ihrer personenbezogenen Daten erfolgt
              freiwillig, allein auf Basis Ihrer Einwilligung. Ohne bestehende
              Einwilligung können wir Ihnen unseren Newsletter leider nicht
              zusenden.
            </p>
            <h4>Widerruf der Einwilligung:</h4>
            <p>
              Die Einwilligung zur Speicherung Ihrer persönlichen Daten und
              ihrer Nutzung für den Newsletterversand können Sie jederzeit mit
              Wirkung für die Zukunft widerrufen. Die Abmeldung kann über den in
              jeder E-Mail enthaltenen Link oder beim unten aufgeführten
              Datenschutzbeauftragten bzw. der für den Datenschutz zuständigen
              Person beantragt werden.
            </p>
            <h3>Kontaktformular</h3>
            <h4>Art und Zweck der Verarbeitung:</h4>
            <p>
              Die von Ihnen eingegebenen Daten werden zum Zweck der
              individuellen Kommunikation mit Ihnen gespeichert. Hierfür ist die
              Angabe einer validen E-Mail-Adresse sowie Ihres Namens
              erforderlich. Diese dient der Zuordnung der Anfrage und der
              anschließenden Beantwortung derselben. Die Angabe weiterer Daten
              ist optional.
            </p>
            <h4>Rechtsgrundlage:</h4>
            <p>
              Die Verarbeitung der in das Kontaktformular eingegebenen Daten
              erfolgt auf der Grundlage eines berechtigten Interesses (Art. 6
              Abs. 1 lit. f DSGVO).
            </p>
            <p>
              Durch Bereitstellung des Kontaktformulars möchten wir Ihnen eine
              unkomplizierte Kontaktaufnahme ermöglichen. Ihre gemachten Angaben
              werden zum Zwecke der Bearbeitung der Anfrage sowie für mögliche
              Anschlussfragen gespeichert.
            </p>
            <p>
              Sofern Sie mit uns Kontakt aufnehmen, um ein Angebot zu erfragen,
              erfolgt die Verarbeitung der in das Kontaktformular eingegebenen
              Daten zur Durchführung vorvertraglicher Maßnahmen (Art. 6 Abs. 1
              lit. b DSGVO).
            </p>
            <h4>Empfänger:</h4>
            <p>Empfänger der Daten sind ggf. Auftragsverarbeiter.</p>
            <h4>Drittlandtransfer:</h4>
            <p>
              Die erhobenen Daten werden ggfs. in folgende Drittländer
              übertragen:
            </p>
            <p>USA</p>
            <p>Folgende Datenschutzgarantien liegen vor:</p>
            <p>
              Angemessenheitsbeschluss EU-Kommission<br />Standard-Vertragsklauseln<br />Binding
              Corporate Rules
            </p>
            <h4>Speicherdauer:</h4>
            <p>
              Daten werden spätestens 6 Monate nach Bearbeitung der Anfrage
              gelöscht.
            </p>
            <p>
              Sofern es zu einem Vertragsverhältnis kommt, unterliegen wir den
              gesetzlichen Aufbewahrungsfristen nach HGB und löschen Ihre Daten
              nach Ablauf dieser Fristen.
            </p>
            <h4>Bereitstellung vorgeschrieben oder erforderlich:</h4>
            <p>
              Die Bereitstellung Ihrer personenbezogenen Daten erfolgt
              freiwillig. Wir können Ihre Anfrage jedoch nur bearbeiten, sofern
              Sie uns Ihren Namen, Ihre E-Mail-Adresse und den Grund der Anfrage
              mitteilen.
            </p>
            <h3 id="widerrufsformular">Widerruf eines Vertrags</h3>
            <p>
              Wenn Sie einen Vertrag widerrufen, verarbeiten wir Ihren Namen,
              Ihre E-Mail-Adresse, den betroffenen Kauf, freiwillige Angaben
              dazu sowie Sprache und Zeitpunkt, um den Widerruf zu bestätigen
              und zu bearbeiten (Art. 6 Abs. 1 lit. b und c DSGVO). Dafür ordnen
              wir ihn Ihrem Abo zu. Passen E-Mail-Adresse und Abo-ID zusammen
              und liegt der Kauf höchstens 14 Tage zurück, erstatten wir die
              Zahlung automatisch bei unserem Zahlungsdienstleister Stripe und
              beenden das Abo.
            </p>
            <p>
              Geben Sie keine Abo-ID an, suchen wir unter Ihrer E-Mail-Adresse
              nach einem passenden Abo. Finden wir eines, enthält die
              Eingangsbestätigung einen zeitlich begrenzten Link, mit dem Sie
              bestätigen, dass der Widerruf von Ihnen kommt. Erst nach einer
              solchen Bestätigung erstatten wir die Zahlung und beenden das Abo;
              ohne sie läuft es unverändert weiter. Dafür speichern wir
              zusätzlich die ID dieses Abos, wie lange der Link gilt, wann Sie
              ihn genutzt haben und ob wir erstattet haben. Finden wir kein Abo,
              fragen wir nach der E-Mail-Adresse des Kaufs und der Abo-ID.
            </p>
            <p>
              Wir speichern den Widerruf sechs Jahre ab dem Ende des
              Kalenderjahres, in dem er bei uns eingegangen ist, und löschen ihn
              danach. In unserer Datenbank geschieht das automatisch, die
              E-Mails dazu in unserem Postfach löschen wir selbst.
            </p>
            <h3 id="kuendigungsformular">Kündigung eines Vertrags</h3>
            <p>
              Wenn Sie einen Vertrag über unser Formular kündigen, verarbeiten
              wir Ihren Namen, Ihre E-Mail-Adresse, den Vertrag, die Art der
              Kündigung, das gewünschte Vertragsende, bei einer
              außerordentlichen Kündigung den Grund, eine freiwillig angegebene
              Abo-ID sowie Sprache und Zeitpunkt. Damit ordnen wir die Kündigung
              Ihrem Vertrag zu, beenden ihn bei unserem Zahlungsdienstleister
              Stripe und bestätigen Ihnen die Kündigung (Art. 6 Abs. 1 lit. b
              und c DSGVO).
            </p>
            <p>
              Geben Sie keine Abo-ID an, suchen wir unter Ihrer E-Mail-Adresse
              nach einem passenden Abo. Finden wir eines, enthält die
              Bestätigung einen zeitlich begrenzten Link, mit dem Sie
              bestätigen, dass die Kündigung von Ihnen kommt. Sie können
              stattdessen auch auf die E-Mail antworten oder uns die Abo-ID
              schicken. Erst nach einer solchen Bestätigung beenden wir das Abo;
              ohne sie läuft es unverändert weiter. Dafür speichern wir
              zusätzlich die ID dieses Abos, wie lange der Link gilt und wann
              Sie ihn genutzt haben. Finden wir kein Abo, fragen wir in der
              Bestätigung nach der E-Mail-Adresse des Kaufs und der Abo-ID.
            </p>
            <p>
              Wir speichern die Kündigung sechs Jahre ab dem Ende des
              Kalenderjahres, in dem sie bei uns eingegangen ist, und löschen
              sie danach. In unserer Datenbank geschieht das automatisch, die
              E-Mails dazu in unserem Postfach löschen wir selbst.
            </p>
            <h3 id="e-mail">E-Mail-Postfach und E-Mail-Versand</h3>
            <p>
              Unser Postfach (z. B. support@whatsanalyze.com) und den Versand
              unserer E-Mails (Abo-Bestätigung, Bestätigung eines PDF-Kaufs,
              Eingangsbestätigung eines Widerrufs, Mitteilung über den Widerruf
              an unser Postfach, Bestätigung einer Kündigung, Mitteilung über
              die Kündigung an unser Postfach, Code für die App-Freischaltung,
              Erinnerung an die Wrapped-Analyse, Nachrichten aus dem
              Kontaktformular) betreibt für uns der E-Mail-Anbieter Purelymail.
              Dabei werden Ihre E-Mail-Adresse und der Inhalt der E-Mails auf
              Servern von Purelymail in den USA verarbeitet und gespeichert.
            </p>
            <h3>Verwendung von Google Analytics</h3>
            <p>
              Soweit Sie ihre Einwilligung gegeben haben, wird auf dieser
              Website Google Analytics eingesetzt, ein Webanalysedienst der
              Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043 USA
              (nachfolgend: „Google“). Google Analytics verwendet sog.
              „Cookies“, also Textdateien, die auf Ihrem Computer gespeichert
              werden und die eine Analyse der Benutzung der Webseite durch Sie
              ermöglichen. Die durch das Cookie erzeugten Informationen über
              Ihre Benutzung dieser Webseite werden in der Regel an einen Server
              von Google in den USA übertragen und dort gespeichert. Aufgrund
              der Aktivierung der IP-Anonymisierung auf diesen Webseiten, wird
              Ihre IP-Adresse von Google jedoch innerhalb von Mitgliedstaaten
              der Europäischen Union oder in anderen Vertragsstaaten des
              Abkommens über den Europäischen Wirtschaftsraum zuvor gekürzt. Nur
              in Ausnahmefällen wird die volle IP-Adresse an einen Server von
              Google in den USA übertragen und dort gekürzt. Die im Rahmen von
              Google Analytics von Ihrem Browser übermittelte IP-Adresse wird
              nicht mit anderen Daten von Google zusammengeführt.
            </p>
            <p>
              Nähere Informationen zu Nutzungsbedingungen und Datenschutz finden
              Sie unter
              <a
                href="https://www.google.com/analytics/terms/de.html und unter https://policies.google.com/?hl=de"
                rel="noopener"
                target="_blank"
                >https://www.google.com/analytics/terms/de.html und unter
                https://policies.google.com/?hl=de</a
              >.
            </p>
            <p>
              Im Auftrag des Betreibers dieser Website wird Google diese
              Informationen benutzen, um Ihre Nutzung der Webseite auszuwerten,
              um Reports über die Webseitenaktivitäten zusammenzustellen und um
              weitere mit der Websitenutzung und der Internetnutzung verbundene
              Dienstleistungen gegenüber dem Webseitenbetreiber zu erbringen.
            </p>
            <p>
              Die von uns gesendeten und mit Cookies, Nutzerkennungen (z. B.
              User-ID) oder Werbe-IDs verknüpften Daten werden nach 14 Monaten
              automatisch gelöscht. Die Löschung von Daten, deren
              Aufbewahrungsdauer erreicht ist, erfolgt automatisch einmal im
              Monat.
            </p>
            <h4>Widerruf der Einwilligung:</h4>
            <p>
              Sie können das Tracking durch Google Analytics auf unserer Website
              unterbinden, indem Sie
              <a
                title="Google Analytics Opt-Out-Cookie setzen"
                onClick="gaOptout();alert('Google Analytics wurde deaktiviert');"
                href="#"
                >diesen Link anklicken</a
              >. Dabei wird ein Opt-out-Cookie auf Ihrem Gerät installiert.
              Damit wird die Erfassung durch Google Analytics für diese Website
              und für diesen Browser zukünftig verhindert, solange das Cookie in
              Ihrem Browser installiert bleibt.
            </p>
            <p>
              Sie können darüber hinaus die Speicherung der Cookies durch eine
              entsprechende Einstellung Ihrer Browser-Software verhindern; wir
              weisen Sie jedoch darauf hin, dass Sie in diesem Fall
              gegebenenfalls nicht sämtliche Funktionen dieser Website
              vollumfänglich werden nutzen können.
            </p>
            <p>
              Sie können darüber hinaus die Erfassung der durch das Cookie
              erzeugten und auf Ihre Nutzung der Webseite bezogenen Daten (inkl.
              Ihrer IP-Adresse) an Google sowie die Verarbeitung dieser Daten
              durch Google verhindern, indem sie das unter dem folgenden Link
              verfügbare Browser-Plugin herunterladen und installieren:
              <a
                href="http://tools.google.com/dlpage/gaoptout?hl=de"
                rel="noopener"
                target="_blank"
                >Browser Add On zur Deaktivierung von Google Analytics</a
              >.
            </p>
            <h3>Verwendung von Scriptbibliotheken (Google Webfonts)</h3>
            <p>
              Um unsere Inhalte browserübergreifend korrekt und grafisch
              ansprechend darzustellen, verwenden wir auf dieser Website „Google
              Web Fonts“ der Google LLC (1600 Amphitheatre Parkway, Mountain
              View, CA 94043, USA; nachfolgend „Google“) zur Darstellung von
              Schriften.
            </p>
            <p>
              Weitere Informationen zu Google Web Fonts finden Sie unter
              <a
                href="https://developers.google.com/fonts/faq"
                rel="noopener nofollow"
                target="_blank"
                >https://developers.google.com/fonts/faq</a
              >
              und in der Datenschutzerklärung von Google:
              <a
                href="https://www.google.com/policies/privacy/"
                rel="noopener nofollow"
                target="_blank"
                >https://www.google.com/policies/privacy/</a
              >.
            </p>
            <h3>Verwendung von Typekit-Webschriftarten von Adobe Fonts</h3>
            <p>
              Wir setzen Typekit-Webschriftarten von Adobe Fonts zur visuellen
              Gestaltung unserer Website ein. Adobe Fonts ist ein Dienst der
              Adobe Systems Software Ireland Companies (4-6 Riverwalk, Citywest
              Business Campus, Dublin 24, Republic of Ireland; nachfolgend
              „Adobe“), der uns den Zugriff auf eine Schriftartenbibliothek
              gewährt.
            </p>
            <p>
              Zur Einbindung der von uns benutzten Schriftarten muss Ihr Browser
              eine Verbindung zu einem Server von Adobe in den USA aufbauen und
              die für unsere Website benötigte Schriftart herunterladen. Adobe
              erhält hierdurch die Information, dass von Ihrer IP-Adresse unsere
              Website aufgerufen wurde.
            </p>
            <p>
              Weitere Informationen zu Adobe Fonts finden Sie in den
              Datenschutzhinweisen von Adobe Fonts, die Sie hier abrufen können:
              <a
                href="https://www.adobe.com/de/privacy/policies/adobe-fonts.html"
                rel="noopener nofollow"
                target="_blank"
                >https://www.adobe.com/de/privacy/policies/adobe-fonts.html</a
              >
            </p>
            <p>
              Wenn Ihr Browser Web Fonts nicht unterstützt, oder Sie Ihre
              Einwilligung nicht erteilen, wird eine Standardschrift von Ihrem
              Computer genutzt.
            </p>
            <h4>Widerruf der Einwilligung:</h4>
            <p>
              Vom Anbieter wird derzeit keine Möglichkeit für einen einfachen
              Opt-out oder ein Blockieren der Datenübertragung angeboten. Wenn
              Sie eine Nachverfolgung Ihrer Aktivitäten auf unserer Website
              verhindern wollen, widerrufen Sie bitte im Cookie-Consent-Tool
              Ihre Einwilligung für die entsprechende Cookie-Kategorie oder alle
              technisch nicht notwendigen Cookies und Datenübertragungen. In
              diesem Fall können Sie unsere Website jedoch ggfs. nicht oder nur
              eingeschränkt nutzen.
            </p>
            <h3>Verwendung von Google Maps</h3>
            <p>
              Auf dieser Website nutzen wir das Angebot von Google Maps. Google
              Maps wird von Google LLC, 1600 Amphitheatre Parkway, Mountain
              View, CA 94043, USA (nachfolgend „Google“) betrieben. Dadurch
              können wir Ihnen interaktive Karten direkt in der Webseite
              anzeigen und ermöglichen Ihnen die komfortable Nutzung der
              Karten-Funktion.<br />Nähere Informationen über die
              Datenverarbeitung durch Google können Sie den
              Google-Datenschutzhinweisen entnehmen:
              <a
                href="https://policies.google.com/privacy"
                rel="noopener nofollow"
                target="_blank"
                >https://policies.google.com/privacy</a
              >. Dort können Sie im Datenschutzcenter auch Ihre persönlichen
              Datenschutz-Einstellungen verändern.
            </p>
            <p>
              Ausführliche Anleitungen zur Verwaltung der eigenen Daten im
              Zusammenhang mit Google-Produkten finden Sie hier:
              <a
                href="https://www.dataliberation.org/"
                rel="noopener nofollow"
                target="_blank"
                >https://www.dataliberation.org</a
              >
            </p>
            <p>
              Durch den Besuch der Website erhält Google Informationen, dass Sie
              die entsprechende Unterseite unserer Webseite aufgerufen haben.
              Dies erfolgt unabhängig davon, ob Google ein Nutzerkonto
              bereitstellt, über das Sie eingeloggt sind, oder ob keine
              Nutzerkonto besteht. Wenn Sie bei Google eingeloggt sind, werden
              Ihre Daten direkt Ihrem Konto zugeordnet.
            </p>
            <p>
              Wenn Sie die Zuordnung in Ihrem Profil bei Google nicht wünschen,
              müssen Sie sich vor Aktivierung des Buttons bei Google ausloggen.
              Google speichert Ihre Daten als Nutzungsprofile und nutzt sie für
              Zwecke der Werbung, Marktforschung und/oder bedarfsgerechter
              Gestaltung seiner Websites. Eine solche Auswertung erfolgt
              insbesondere (selbst für nicht eingeloggte Nutzer) zur Erbringung
              bedarfsgerechter Werbung und um andere Nutzer des sozialen
              Netzwerks über Ihre Aktivitäten auf unserer Website zu
              informieren. Ihnen steht ein Widerspruchsrecht zu gegen die
              Bildung dieser Nutzerprofile, wobei Sie sich zur Ausübung dessen
              an Google richten müssen.
            </p>
            <h4>Widerruf der Einwilligung:</h4>
            <p>
              Vom Anbieter wird derzeit keine Möglichkeit für einen einfachen
              Opt-out oder ein Blockieren der Datenübertragung angeboten. Wenn
              Sie eine Nachverfolgung Ihrer Aktivitäten auf unserer Website
              verhindern wollen, widerrufen Sie bitte im Cookie-Consent-Tool
              Ihre Einwilligung für die entsprechende Cookie-Kategorie oder alle
              technisch nicht notwendigen Cookies und Datenübertragungen. In
              diesem Fall können Sie unsere Website jedoch ggfs. nicht oder nur
              eingeschränkt nutzen.
            </p>
            <h3>Eingebettete YouTube-Videos</h3>
            <p>
              Auf unserer Website betten wir YouTube-Videos ein. Betreiber der
              entsprechenden Plugins ist die YouTube, LLC, 901 Cherry Ave., San
              Bruno, CA 94066, USA (nachfolgend „YouTube“). Die YouTube, LLC ist
              einer Tochtergesellschaft der Google LLC, 1600 Amphitheatre Pkwy,
              Mountain View, CA 94043, USA (nachfolgend „Google“). Wenn Sie eine
              Seite mit dem YouTube-Plugin besuchen, wird eine Verbindung zu
              Servern von YouTube hergestellt. Dabei wird YouTube mitgeteilt,
              welche Seiten Sie besuchen. Wenn Sie in Ihrem YouTube-Account
              eingeloggt sind, kann YouTube Ihr Surfverhalten Ihnen persönlich
              zuzuordnen. Dies verhindern Sie, indem Sie sich vorher aus Ihrem
              YouTube-Account ausloggen.
            </p>
            <p>
              Wird ein YouTube-Video gestartet, setzt der Anbieter Cookies ein,
              die Hinweise über das Nutzerverhalten sammeln.
            </p>
            <p>
              Weitere Informationen zu Zweck und Umfang der Datenerhebung und
              ihrer Verarbeitung durch YouTube erhalten Sie in den
              Datenschutzerklärungen des Anbieters, Dort erhalten Sie auch
              weitere Informationen zu Ihren diesbezüglichen Rechten und
              Einstellungsmöglichkeiten zum Schutze Ihrer Privatsphäre (<a
                href="https://policies.google.com/privacy"
                >https://policies.google.com/privacy</a
              >).
            </p>
            <h4>Widerruf der Einwilligung:</h4>
            <p>
              Vom Anbieter wird derzeit keine Möglichkeit für einen einfachen
              Opt-out oder ein Blockieren der Datenübertragung angeboten. Wenn
              Sie eine Nachverfolgung Ihrer Aktivitäten auf unserer Website
              verhindern wollen, widerrufen Sie bitte im Cookie-Consent-Tool
              Ihre Einwilligung für die entsprechende Cookie-Kategorie oder alle
              technisch nicht notwendigen Cookies und Datenübertragungen. In
              diesem Fall können Sie unsere Website jedoch ggfs. nicht oder nur
              eingeschränkt nutzen.
            </p>
            <h3>Google AdWords</h3>
            <p>
              Unsere Website nutzt das Google Conversion-Tracking.
              Betreibergesellschaft der Dienste von Google AdWords ist die
              Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043,
              USA. Sind Sie über eine von Google geschaltete Anzeige auf unsere
              Webseite gelangt, wird von Google Adwords ein Cookie auf Ihrem
              Rechner gesetzt. Das Cookie für Conversion-Tracking wird gesetzt,
              wenn ein Nutzer auf eine von Google geschaltete Anzeige klickt.
            </p>
            <p>
              Besucht der Nutzer bestimmte Seiten unserer Website und das Cookie
              ist noch nicht abgelaufen, können wir und Google erkennen, dass
              der Nutzer auf die Anzeige geklickt hat und zu dieser Seite
              weitergeleitet wurde. Jeder Google AdWords-Kunde erhält ein
              anderes Cookie. Cookies können somit nicht über die Websites von
              AdWords-Kunden nachverfolgt werden. Die mithilfe des
              Conversion-Cookies eingeholten Informationen dienen dazu,
              Conversion-Statistiken für AdWords-Kunden zu erstellen, die sich
              für Conversion-Tracking entschieden haben. Die Kunden erfahren die
              Gesamtanzahl der Nutzer, die auf ihre Anzeige geklickt haben und
              zu einer mit einem Conversion-Tracking-Tag versehenen Seite
              weitergeleitet wurden. Sie erhalten jedoch keine Informationen,
              mit denen sich Nutzer persönlich identifizieren lassen.
            </p>
            <p>
              Nähere Informationen über die Datenverarbeitung durch Google
              können Sie den Google-Datenschutzhinweisen entnehmen:
              <a
                href="https://policies.google.com/privacy"
                rel="noopener nofollow"
                target="_blank"
                >https://policies.google.com/privacy</a
              >. Dort können Sie im Datenschutzcenter auch Ihre persönlichen
              Datenschutz-Einstellungen verändern.
            </p>
            <h4>Widerruf der Einwilligung:</h4>
            <p>
              Vom Anbieter wird derzeit keine Möglichkeit für einen einfachen
              Opt-out oder ein Blockieren der Datenübertragung angeboten. Wenn
              Sie eine Nachverfolgung Ihrer Aktivitäten auf unserer Website
              verhindern wollen, widerrufen Sie bitte im Cookie-Consent-Tool
              Ihre Einwilligung für die entsprechende Cookie-Kategorie oder alle
              technisch nicht notwendigen Cookies und Datenübertragungen. In
              diesem Fall können Sie unsere Website jedoch ggfs. nicht oder nur
              eingeschränkt nutzen.
            </p>
            <h3>Einsatz von Google Remarketing</h3>
            <p>
              Diese Website verwendet die Remarketing-Funktion der Google Inc.
              Betreibergesellschaft der Dienste von Google Remarketing ist die
              Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043,
              USA (nachfolgend „Google“).
            </p>
            <p>
              Die Funktion dient dazu, Websitebesuchern innerhalb des
              Google-Werbenetzwerks interessenbezogene Werbeanzeigen zu
              präsentieren. Im Browser des Websitebesuchers wird ein sog.
              „Cookie“ gespeichert, der es ermöglicht, den Besucher
              wiederzuerkennen, wenn dieser Webseiten aufruft, die dem
              Werbenetzwerk von Google angehören. Auf diesen Seiten können dem
              Besucher Werbeanzeigen präsentiert werden, die sich auf Inhalte
              beziehen, die der Besucher zuvor auf Webseiten aufgerufen hat, die
              die Remarketing Funktion von Google verwenden.
            </p>
            <p>
              Nähere Informationen über die Datenverarbeitung durch Google
              können Sie den Google-Datenschutzhinweisen entnehmen:
              <a
                href="https://policies.google.com/privacy"
                rel="noopener nofollow"
                target="_blank"
                >https://policies.google.com/privacy</a
              >. Dort können Sie im Datenschutzcenter auch Ihre persönlichen
              Datenschutz-Einstellungen verändern.
            </p>
            <h4>Widerruf der Einwilligung:</h4>
            <p>
              Vom Anbieter wird derzeit keine Möglichkeit für einen einfachen
              Opt-out oder ein Blockieren der Datenübertragung angeboten. Wenn
              Sie eine Nachverfolgung Ihrer Aktivitäten auf unserer Website
              verhindern wollen, widerrufen Sie bitte im Cookie-Consent-Tool
              Ihre Einwilligung für die entsprechende Cookie-Kategorie oder alle
              technisch nicht notwendigen Cookies und Datenübertragungen. In
              diesem Fall können Sie unsere Website jedoch ggfs. nicht oder nur
              eingeschränkt nutzen.
            </p>
            <h3 id="cloud-ki">
              KI-Auswertung in der Cloud (OpenAI oder Anthropic)
            </h3>
            <h4>Art und Zweck der Verarbeitung:</h4>
            <p>
              Die KI-Auswertung eines Chats und den KI-Coach können Sie auf
              Ihrem Gerät oder, wenn Sie es auswählen, in der Cloud ausführen.
              Für die Cloud bereitet Ihr Browser oder die App den Chat zuerst
              auf Ihrem Gerät auf: Die Software wählt Auszüge aus und kürzt
              lange Nachrichten, ersetzt die Namen der Personen im Chat durch
              Platzhalter („Person A“, „Person B“ …) und entfernt
              Telefonnummern, E-Mail-Adressen, Links und IBANs. Vor dem Absenden
              können Sie sich genau ansehen, was übertragen wird.
            </p>
            <p>
              Übertragen werden diese anonymisierten Auszüge, die Zahl der
              Nachrichten je Platzhalter, Zeitraum und Gesamtzahl der
              Nachrichten, auf Ihrem Gerät berechnete Kennzahlen des Chats (etwa
              Antwortzeiten), die gewählte Sprache, Ihre Frage an die KI und,
              falls Sie ihn angeben, Ihr Hintergrund zum Chat; Frage,
              Hintergrund und Nachrichten an den KI-Coach werden auf dieselbe
              Weise anonymisiert. Gibt es zu einem gespeicherten Chat schon
              Auswertungen, werden auch kurze Erkenntnisse daraus mitgesendet,
              ebenso anonymisiert; Sie können sie auf der Website unter „Deine
              Chats“ und in der App im Menü des Chats entfernen. Die Auszüge
              können trotzdem Angaben enthalten, die Rückschlüsse auf Personen
              zulassen, etwa Namen weiterer Personen, Orte oder Ereignisse, die
              im Chat erwähnt werden.
            </p>
            <p>
              In WhatsApp Wrapped können Sie zusätzlich ein Bild Ihres Chats
              zeichnen lassen. Nur wenn Sie dem zustimmen, werden auf dieselbe
              Weise anonymisierte Auszüge aus den Nachrichten des Jahres über
              unsere Cloud Function an OpenAI gesendet, das daraus die Szene
              beschreibt und das Bild zeichnet. Auch diese Auszüge und das Bild
              speichern wir dabei nicht.
            </p>
            <p>
              Die Daten gehen an unsere Cloud Function bei Google Cloud (Google
              Ireland Limited, Rechenzentrum in den USA), die sie an den
              KI-Anbieter weiterleitet und dessen Antwort an Ihren Browser oder
              die App zurückgibt. Erst auf Ihrem Gerät werden die echten Namen
              wieder eingesetzt. Wir speichern weder die Auszüge noch die
              Antworten. Damit wir die Nutzung begrenzen können, zählen wir die
              Auswertungen je Tag: bei Abonnenten unter ihrer Abo-Kennung, bei
              der kostenlosen Vorschau unter einem Hashwert aus IP-Adresse und
              Datum, der nach zwei Tagen gelöscht wird. Bei Abonnenten prüft
              unser Server dazu E-Mail-Adresse und Abo-Kennung (bzw. den
              Kaufbeleg aus der App); diese Angaben erhält der KI-Anbieter
              nicht.
            </p>
            <h4>Empfänger:</h4>
            <p>
              Welchen KI-Anbieter wir nutzen, legen wir in unserer Konfiguration
              fest; derzeit ist das OpenAI. Empfänger ist entweder die OpenAI,
              L.L.C., 1455 3rd Street, San Francisco, CA 94158, USA, oder die
              Anthropic, PBC, 548 Market Street, PMB 90375, San Francisco, CA
              94104, USA, jeweils als unser Auftragsverarbeiter. Bei OpenAI
              haben wir das Speichern der Anfragen zum späteren Abruf
              abgeschaltet. Die Anbieter können Anfragen nach ihren Bedingungen
              für API-Kunden dennoch für einen begrenzten Zeitraum aufbewahren,
              etwa um Missbrauch zu erkennen; nach diesen Bedingungen verwenden
              sie die Daten nicht zum Training ihrer Modelle.
            </p>
            <h4>Rechtsgrundlage:</h4>
            <p>
              Art. 6 Abs. 1 lit. b DSGVO: die Durchführung der von Ihnen
              angeforderten Auswertung, bei Abonnenten als Teil des Vertrags.
              Soweit die Auszüge Angaben über andere Personen im Chat enthalten,
              Art. 6 Abs. 1 lit. f DSGVO: Ihr und unser berechtigtes Interesse
              an der gewünschten Auswertung. Deren Interessen schützen wir,
              indem Namen und Kontaktdaten vor dem Absenden ersetzt werden und
              wir nichts davon speichern.
            </p>
            <h4>Drittlandtransfer:</h4>
            <p>
              USA. Die Übermittlung an den KI-Anbieter stützen wir auf die
              Standardvertragsklauseln der EU-Kommission (Art. 46 Abs. 2 lit. c
              DSGVO).
            </p>
            <h4>Bereitstellung vorgeschrieben oder erforderlich:</h4>
            <p>
              Die Cloud-KI ist freiwillig. Auf Geräten, die es unterstützen,
              läuft die KI-Auswertung auch ganz auf Ihrem Gerät, ohne dass
              Inhalte übertragen werden.
            </p>

            <h3 id="ios-app">WhatsAnalyze-App für iOS</h3>
            <p>
              Diese Datenschutzerklärung gilt auch für unsere iOS-App. Ihre
              Chats wertet die App auf Ihrem Gerät aus und speichert sie nur
              dort. Daten verlassen Ihr Gerät in diesen Fällen:
            </p>
            <ul>
              <li>
                Käufe im App Store wickelt Apple ab (Apple Distribution
                International Ltd., Hollyhill Industrial Estate, Hollyhill,
                Cork, Irland); Zahlungsdaten erhalten wir nicht. Für die
                Cloud-KI sendet die App den von Apple signierten Kaufbeleg Ihres
                Pro-Abos an unseren Server. Wir prüfen ihn und können bei Apple
                den aktuellen Status des Abos abfragen. Die Auswertungen je Tag
                zählen wir unter der ursprünglichen Transaktionsnummer.
              </li>
              <li>
                Ein Abo von der Website schalten Sie in der App mit Ihrer
                E-Mail-Adresse frei: Wir senden Ihnen einen sechsstelligen Code
                per E-Mail. Den Code und die Zähler gegen Missbrauch speichern
                wir nur als Hashwerte und mit Ablaufzeit. Nach Eingabe des Codes
                erhält die App einen signierten Nachweis, der höchstens eine
                Woche gilt und regelmäßig erneuert wird.
              </li>
              <li>
                Die Cloud-KI der App funktioniert wie
                <a href="#cloud-ki">oben beschrieben</a>. Sie startet nur, wenn
                Sie sie antippen. Die KI-Auswertung auf dem iPhone nutzt das
                Modell von Apple auf Ihrem Gerät und überträgt nichts.
              </li>
              <li>
                Für die Nutzungsstatistik verwendet die App Google Analytics für
                Firebase (Google Ireland Limited, Gordon House, Barrow Street,
                Dublin 4, Irland). Erfasst werden eine zufällige Kennung der
                App-Installation, geöffnete Bildschirme und genutzte Funktionen,
                Anzahlen wie die der Nachrichten und Teilnehmer, Käufe sowie
                Angaben zu Gerät, Betriebssystem, Sprache und ungefährem
                Standort. Inhalte oder Namen aus Ihren Chats werden nicht
                erfasst, und die App nutzt keine Werbe-ID. Die Daten können an
                die Google LLC in den USA übermittelt werden. Sie können die
                Statistik jederzeit in der App unter „Einstellungen“ mit dem
                Schalter „Anonyme Nutzung teilen“ abschalten.
              </li>
            </ul>
            <p>
              Rechtsgrundlage für Käufe, Freischaltung und Cloud-KI: Art. 6 Abs.
              1 lit. b DSGVO. Rechtsgrundlage für die Nutzungsstatistik: unser
              berechtigtes Interesse, die App zu verbessern (Art. 6 Abs. 1 lit.
              f DSGVO). Sie können ihr jederzeit mit dem genannten Schalter
              widersprechen.
            </p>

            <h3>SSL-Verschlüsselung</h3>
            <p>
              Um die Sicherheit Ihrer Daten bei der Übertragung zu schützen,
              verwenden wir dem aktuellen Stand der Technik entsprechende
              Verschlüsselungsverfahren (z. B. SSL) über HTTPS.
            </p>
            <hr />
            <h3>Information über Ihr Widerspruchsrecht nach Art. 21 DSGVO</h3>
            <h4>Einzelfallbezogenes Widerspruchsrecht</h4>
            <p>
              Sie haben das Recht, aus Gründen, die sich aus Ihrer besonderen
              Situation ergeben, jederzeit gegen die Verarbeitung Sie
              betreffender personenbezogener Daten, die aufgrund Art. 6 Abs. 1
              lit. f DSGVO (Datenverarbeitung auf der Grundlage einer
              Interessenabwägung) erfolgt, Widerspruch einzulegen; dies gilt
              auch für ein auf diese Bestimmung gestütztes Profiling im Sinne
              von Art. 4 Nr. 4 DSGVO.
            </p>
            <p>
              Legen Sie Widerspruch ein, werden wir Ihre personenbezogenen Daten
              nicht mehr verarbeiten, es sei denn, wir können zwingende
              schutzwürdige Gründe für die Verarbeitung nachweisen, die Ihre
              Interessen, Rechte und Freiheiten überwiegen, oder die
              Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung
              von Rechtsansprüchen.
            </p>
            <h4>Empfänger eines Widerspruchs</h4>
            <hr />
            <h3>Änderung unserer Datenschutzbestimmungen</h3>
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit
              sie stets den aktuellen rechtlichen Anforderungen entspricht oder
              um Änderungen unserer Leistungen in der Datenschutzerklärung
              umzusetzen, z.B. bei der Einführung neuer Services. Für Ihren
              erneuten Besuch gilt dann die neue Datenschutzerklärung.
            </p>
            <h3>Fragen an den Datenschutzbeauftragten</h3>
            <p>
              Wenn Sie Fragen zum Datenschutz haben, schreiben Sie uns bitte
              eine E-Mail oder wenden Sie sich direkt an die für den Datenschutz
              verantwortliche Person in unserer Organisation:
              <a href="mailto:privacy@whatsanalyze.com"
                >privacy@whatsanalyze.com</a
              >
            </p>
          </section>
        </article>
      </div>
    </section>
  </div>
</template>

<script>
import {
  SELLER_EMAIL,
  withdrawalInfo,
  withdrawalUrl,
} from "~/functions/src/legal/withdrawalInfo";

export default {
  name: "Impressum",
  setup() {
    // The same text the purchase mails carry, German first.
    const withdrawalInfos = ["de", "en"].map((lang) => ({
      lang,
      url: withdrawalUrl(lang),
      path: withdrawalUrl(lang, ""),
      ...withdrawalInfo(lang),
    }));
    return { localePath: useLocalePath(), SELLER_EMAIL, withdrawalInfos };
  },
  data() {
    return { contactDialog: false };
  },
};
</script>

<style lang="scss" scoped>
// Same light surface as every other section, below the dark hero — the page
// used to butt raw white straight up against the dark sticky header.
.impressum-surface {
  background: $wa-surface-light;
  color: $wa-ink;
  padding: clamp(2.5rem, 6vw, 4rem) 0;
}

// The page's side gutter.
.impressum-surface__inner {
  padding: 0 16px;
}

// Long legal text: one readable column, a clear rhythm of section → heading →
// paragraph, and every part of the page inside this wrapper (the terms and
// the privacy policy used to sit outside it and lost all of its styles).
.impressum {
  max-width: 44rem;
  margin: 0 auto;

  h2 {
    font-size: clamp(1.6rem, 3.6vw, 2rem);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.01em;
    color: $wa-ink;
    margin: 0 0 1.25rem;
  }

  h3 {
    font-size: 1.2rem;
    font-weight: 700;
    line-height: 1.3;
    color: $wa-ink;
    margin: 2.25rem 0 0.6rem;
  }

  // The privacy policy's per-purpose labels ("Rechtsgrundlage:",
  // "Empfänger:" …): small and quiet, so the section titles above them stand
  // out.
  h4 {
    font-size: 0.8rem;
    font-weight: 700;
    line-height: 1.4;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: $wa-ink-faint;
    margin: 1.5rem 0 0.35rem;
  }

  h2 + h3 {
    margin-top: 0;
  }

  h3 + h4 {
    margin-top: 0.75rem;
  }

  p,
  li {
    font-size: 1rem;
    line-height: 1.7;
    color: $wa-ink-muted;
  }

  p {
    margin: 0 0 1rem;
  }

  ul {
    list-style: disc;
    margin: 0 0 1rem;
    padding-left: 1.25rem;
  }

  li {
    margin-bottom: 0.35rem;
    padding-left: 0.2rem;

    &::marker {
      color: $wa-accent;
    }
  }

  a {
    color: $wa-accent-dark;
    text-decoration: underline;
    text-underline-offset: 2px;
    // The privacy policy quotes long URLs; let them wrap on phones.
    overflow-wrap: anywhere;
  }
}

.impressum__lang-note {
  background: $wa-surface-white;
  border: 1px solid $wa-border;
  border-left: 3px solid $wa-accent;
  border-radius: 0 $wa-radius-md $wa-radius-md 0;
  padding: 0.9rem 1.2rem;
  margin: 0 0 1.5rem;
  font-size: 0.95rem;
}

.impressum__toc {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;

  a {
    display: inline-block;
    padding: 0.4rem 0.95rem;
    border: 1px solid $wa-border;
    border-radius: $wa-radius-pill;
    background: $wa-surface-white;
    color: $wa-ink;
    font-size: 0.9rem;
    font-weight: 600;
    text-decoration: none;
    transition:
      border-color 0.15s ease,
      color 0.15s ease;

    &:hover,
    &:focus-visible {
      border-color: $wa-accent;
      color: $wa-accent-dark;
    }
  }
}

.impressum__section {
  padding-top: 2.5rem;
  margin-top: 2.5rem;
  border-top: 1px solid $wa-border;
  // Land anchored sections below the sticky header.
  scroll-margin-top: 5rem;
}

.impressum__card {
  display: grid;
  gap: 1.25rem;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  background: $wa-surface-white;
  border: 1px solid $wa-border;
  border-radius: $wa-radius-lg;
  box-shadow: $wa-shadow-sm;
}

.impressum__address {
  font-style: normal;
  line-height: 1.6;
  color: $wa-ink;

  strong {
    font-size: 1.1rem;
  }
}

.impressum__facts {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0.6rem 1.5rem;
  margin: 0;
  padding-top: 1.25rem;
  border-top: 1px solid $wa-border;

  dt {
    font-size: 0.9rem;
    font-weight: 600;
    color: $wa-ink;
  }

  dd {
    margin: 0;
    font-size: 0.95rem;
    color: $wa-ink-muted;
  }

  @media (max-width: 599px) {
    grid-template-columns: 1fr;
    gap: 0.15rem;

    dd + dt {
      margin-top: 0.75rem;
    }
  }
}

.impressum__translation {
  margin-top: 2.5rem;
}

.impressum__translation-note {
  font-style: italic;
}

.impressum .impressum__withdraw {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0.4rem 1.4rem;
  border: 1px solid $wa-accent-dark;
  border-radius: $wa-radius-pill;
  font-weight: 600;
  text-decoration: none;
}

.impressum__contact-link {
  padding: 0;
  border: none;
  background: none;
  color: $wa-accent-dark;
  font: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}
</style>
