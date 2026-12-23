<!-- Englische Fassung von AllgemeineBedingungen (gleiche Schalter aus
     competition.bedingungen, gleiche Anker). Wer den deutschen Text ändert,
     ändert diesen mit. Beim Haftungsausschluss gilt die deutsche Fassung. -->
<script setup>
const { atemschutz, team, g26OhnePA, musik, ausfallOhneErstattung } =
  useAppConfig().competition.bedingungen;

const ohnePA = atemschutz !== "mit";
const mitPA = atemschutz !== "ohne";
const beides = ohnePA && mitPA;
</script>

<template>
  <div>
    <h2 id="ausruestung" class="title is-4">Gear</h2>

    <div class="content">
      <p v-if="ohnePA">
        <strong>Without breathing air:</strong> You run in full personal
        protective equipment, with the SCBA strapped on your back. You may not
        wear a mask, so there's no demand valve either.
      </p>
      <p v-if="mitPA">
        <strong>On air:</strong> You run in full personal protective equipment
        and on breathing air. The mask stays on and connected to the demand
        valve for the entire race.
      </p>
      <ul>
        <li>Firefighting boots to DIN EN 345-2 / S3 or equivalent</li>
        <li>
          Turnout jacket and trousers to DIN EN 469, suitable for interior
          attack
        </li>
        <li>Firefighting gloves to DIN EN 659 – no technical rescue gloves</li>
        <li>Firefighting helmet</li>
        <li>
          SCBA (compressed air breathing apparatus) on your back – bring your
          own, whether negative or positive pressure, steel or composite
          cylinder
        </li>
      </ul>
      <p v-if="mitPA">We can't fill air cylinders on site.</p>
      <p>
        THW: complete multifunctional protective suit (MEA), SCBA wearer
        version, with inner trousers.
      </p>
    </div>

    <h2 id="g26" class="title is-4 mt-6">G 26.3</h2>

    <div class="content">
      <template v-if="mitPA || g26OhnePA">
        <p>
          <strong>Valid G 26.3 – or no start.</strong>
          <template v-if="g26OhnePA"> Even without breathing air.</template>
          <template v-else-if="beides"> This applies to everyone running on air.</template>
          You show it when you pick up your bib.
        </p>
        <p>
          Not from Germany? Then you need the G 26.3 or your country's
          equivalent – the medical clearance to wear breathing apparatus.
        </p>
      </template>
      <p v-if="ohnePA && !g26OhnePA">Without breathing air, you don't need a G 26.3.</p>
    </div>

    <h2 class="title is-4 mt-6">What stays behind</h2>

    <div class="content">
      <ul>
        <li>Rescue belt and helmet light</li>
        <li>Accessories such as door wedges, carabiners, lights or SCBA tallies</li>
        <li v-if="!musik">
          Music and headphones: you need to hear when someone wants to pass.
        </li>
      </ul>
      <p>
        We check your gear before the start. Whatever doesn't survive the
        wobble test comes off.
      </p>
    </div>

    <h2 class="title is-4 mt-6">Cameras</h2>

    <div class="content">
      <ul>
        <li>
          On the helmet only in a proper mount, tight and secured against
          falling off – no home-made rigs.
        </li>
        <li>
          On a chest strap only with an extra safety line, for example a short
          sling.
        </li>
      </ul>
    </div>

    <template v-if="musik">
      <h2 class="title is-4 mt-6">Music</h2>

      <div class="content">
        <p>
          Music on headphones is allowed – quiet enough that you hear when
          someone wants to pass. Stow the device so it can't fall out.
        </p>
      </div>
    </template>

    <h2 id="disqualifikation" class="title is-4 mt-6">Disqualification</h2>

    <div class="content">
      <p>You're disqualified if you …</p>
      <ul>
        <li>break the rules or behave unsportingly</li>
        <li>obstruct others or don't let faster runners pass</li>
        <li>leave the course</li>
        <li>
          take off any part of your gear on the way – gloves included – or
          tamper with it
        </li>
        <li>lose something and don't pick it up yourself</li>
        <li>wear someone else's gear</li>
        <li v-if="team">
          carry your own teammate – pulling and pushing are allowed
        </li>
        <li v-if="team">
          are more than an arm's length from your team at the start or on the
          last two floors before the finish
        </li>
      </ul>
      <p>
        <strong>You finish the way you started.</strong>
      </p>
    </div>

    <h2 class="title is-4 mt-6">Entry fee</h2>

    <div class="content">
      <p>
        If you don't show up or get disqualified, you don't get your entry fee
        back.<template v-if="ausfallOhneErstattung">
          The same applies if the race is cancelled due to force
          majeure.</template
        >
      </p>
    </div>

    <h2 id="haftungsausschluss" class="title is-4 mt-6">Liability waiver</h2>

    <div class="content">
      <p><strong>By starting, you accept the liability waiver.</strong></p>
      <p class="is-size-7 has-text-grey">
        This translation is for your information. The German version is
        legally binding.
      </p>

      <h3 class="is-size-5">Participant declaration</h3>
      <p>
        Without any limitation of an organiser's responsibility for the conduct
        of the race, I make the following declaration:
      </p>
      <ol>
        <li>
          <strong>Description of risks:</strong> I know and am fully aware of
          the dangers involved in taking part in the above race. I recognise
          that striving for outstanding performance involves a risk, namely
          that I must push my physical abilities to the absolute limit. I know
          and accept that taking part in such a competitive sport can endanger
          life and physical safety. These dangers threaten everyone in the
          race and training area, in particular from environmental conditions,
          technical equipment, atmospheric influences and natural or
          artificial obstacles. I am aware that certain events cannot always
          be foreseen or kept under control and therefore cannot be eliminated
          or prevented by safety precautions. I take part in the race at my
          own risk. The liability of the organiser and the race management
          towards the participants is limited to intent and gross negligence.
          Any further liability is excluded.
        </li>
        <li>
          <strong>Willingness to take risks:</strong> I must judge for myself
          whether the race or training course is too difficult for me under
          the given conditions. I declare that I will report obvious safety
          defects to the race management immediately.
        </li>
        <li>
          <strong>Personal liability:</strong> I am aware that I may be
          personally liable to third parties for damage resulting from bodily
          injury or damage to property caused by my participation in training
          or the race. I acknowledge that it is not the organiser's
          responsibility to check or monitor my gear. I declare that I will
          familiarise myself with the applicable race regulations. I confirm
          that I have read the above liability waiver.
        </li>
      </ol>

      <h3 class="is-size-5">Accident insurance (non-binding information)</h3>
      <p>
        <strong>Volunteer fire brigade:</strong> Members of a volunteer fire
        brigade, including the youth fire brigade, are usually covered by their
        own statutory accident insurance if their commander has sent them to
        the race as part of their fire service duty.
      </p>
      <p>
        <strong>Industrial and plant fire brigade:</strong> Members of
        industrial and plant fire brigades are usually insured themselves if
        they take part as part of their professional activity under § 2 (1)
        no. 1 SGB VII (German Social Code, Book VII). The responsible accident
        insurer is the employer's liability insurance association the company
        belongs to. We recommend clarifying your cover with your employer in
        good time.
      </p>
      <p>
        <strong>Professional fire brigade:</strong> Civil servants of a
        professional fire brigade are usually insured themselves if an accident
        at the race is recognised as an accident on duty under the German Civil
        Servants' Pensions Act.
      </p>
    </div>
  </div>
</template>
