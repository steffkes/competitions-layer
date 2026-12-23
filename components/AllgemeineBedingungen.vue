<!-- Was bei jedem Wettkampf gilt: Ausrüstung, G 26.3, Kameras, Musik, Disqualifikation,
     Startgeld, Haftung. Was zutrifft, schaltet competition.bedingungen in app.config.ts.
     Wertung, Ablauf und Besonderheiten gehören auf die Regeln-Seite des Projekts.
     Keine Props; der Text nennt bewusst keinen Wettkampf beim Namen.
     Auf Seiten unter /en/… steht die englische Fassung (AllgemeineBedingungenEn). -->
<script setup>
const { atemschutz, team, g26OhnePA, musik, ausfallOhneErstattung } =
  useAppConfig().competition.bedingungen;

const englisch = useEnglisch();

const ohnePA = atemschutz !== "mit";
const mitPA = atemschutz !== "ohne";
const beides = ohnePA && mitPA;
</script>

<template>
  <AllgemeineBedingungenEn v-if="englisch" />
  <div v-else>
    <h2 id="ausruestung" class="title is-4">Ausrüstung</h2>

    <div class="content">
      <p v-if="ohnePA">
        <strong>Ohne PA:</strong> Du läufst in kompletter persönlicher
        Schutzausrüstung, das Atemschutzgerät geschultert auf dem Rücken. Eine
        Maske darfst du nicht tragen, deshalb gibt es auch keinen Lungenautomaten.
      </p>
      <p v-if="mitPA">
        <strong>Mit PA:</strong> Du läufst in kompletter persönlicher
        Schutzausrüstung und unter Atemschutz. Die Maske bleibt den ganzen
        Wettkampf über auf und am Lungenautomaten angeschlossen.
      </p>
      <ul>
        <li>Einsatzstiefel nach DIN EN 345-2 / S3 oder gleichwertig</li>
        <li>
          Einsatzjacke und Einsatzhose nach DIN EN 469, geeignet für den
          Innenangriff
        </li>
        <li>Feuerwehrschutzhandschuhe nach DIN EN 659 – keine THL-Handschuhe</li>
        <li>Feuerwehrhelm</li>
        <li>
          Atemschutzgerät (Pressluftatmer) auf dem Rücken – bring dein eigenes
          mit, egal ob Normal- oder Überdruck, Stahl- oder Compositeflasche
        </li>
      </ul>
      <p v-if="mitPA">
        Vor Ort können wir keine Atemluftflaschen füllen.
      </p>
      <p>
        THW: kompletter Multifunktionaler Einsatzschutzanzug (MEA), Variante
        Atemschutzgeräteträger, mit Innenhose.
      </p>
    </div>

    <h2 id="g26" class="title is-4 mt-6">G 26.3</h2>

    <div class="content">
      <template v-if="mitPA || g26OhnePA">
        <p>
          <strong>Gültige G 26.3 – oder kein Start.</strong>
          <template v-if="g26OhnePA"> Auch ohne Atemschutz.</template>
          <template v-else-if="beides"> Das gilt für alle, die mit PA laufen.</template>
          Du zeigst sie vor, wenn du deine Startnummer abholst.
        </p>
        <p>
          Du kommst nicht aus Deutschland? Dann brauchst du die G 26.3 oder das
          Gegenstück aus deinem Land – die Tauglichkeit für
          Atemschutzgeräteträger.
        </p>
      </template>
      <p v-if="ohnePA && !g26OhnePA">Ohne PA brauchst du keine G 26.3.</p>
    </div>

    <h2 class="title is-4 mt-6">Was nicht mitläuft</h2>

    <div class="content">
      <ul>
        <li>Haltegurt (Koppel) und Helmlampe</li>
        <li>Zubehör wie Keile, Karabiner, Leuchten oder Atemschutz-Tally</li>
        <li v-if="!musik">
          Musik und Kopfhörer: Du musst hören, wenn dich jemand überholen will.
        </li>
      </ul>
      <p>
        Vor dem Start schauen wir uns deine Ausrüstung an. Was beim Wackeltest
        nicht hält, kommt ab.
      </p>
    </div>

    <h2 class="title is-4 mt-6">Kameras</h2>

    <div class="content">
      <ul>
        <li>
          Am Helm nur in der passenden Halterung, fest und gegen Abfallen
          gesichert – keine Eigenbauten.
        </li>
        <li>
          Am Brustgurt nur mit zusätzlicher Sicherung, zum Beispiel einer kurzen
          Bandschlinge.
        </li>
      </ul>
    </div>

    <template v-if="musik">
      <h2 class="title is-4 mt-6">Musik</h2>

      <div class="content">
        <p>
          Musik über Kopfhörer ist erlaubt – so leise, dass du hörst, wenn dich
          jemand überholen will. Verstau das Gerät so, dass es nicht herausfällt.
        </p>
      </div>
    </template>

    <h2 id="disqualifikation" class="title is-4 mt-6">Disqualifikation</h2>

    <div class="content">
      <p>Disqualifiziert wird, wer …</p>
      <ul>
        <li>sich nicht an die Regeln hält oder sich unsportlich verhält</li>
        <li>andere behindert oder Schnellere nicht vorbeilässt</li>
        <li>die Strecke verlässt</li>
        <li>
          unterwegs Teile der Ausrüstung ablegt – auch die Handschuhe zählen
          dazu – oder daran herummanipuliert
        </li>
        <li>etwas verliert und nicht selbst wieder aufhebt</li>
        <li>die Ausrüstung von jemand anderem trägt</li>
        <li v-if="team">
          die Person aus dem eigenen Team trägt – ziehen und schieben ist
          erlaubt
        </li>
        <li v-if="team">
          beim Start oder auf den letzten beiden Etagen vor dem Ziel weiter als
          eine Armlänge vom Team entfernt ist
        </li>
      </ul>
      <p>
        <strong>Du kommst oben an, wie du unten gestartet bist.</strong>
      </p>
    </div>

    <h2 class="title is-4 mt-6">Startgebühr</h2>

    <div class="content">
      <p>
        Wer nicht antritt oder disqualifiziert wird, bekommt die Startgebühr
        nicht zurück.<template v-if="ausfallOhneErstattung">
          Das gilt auch, wenn der Wettkampf wegen höherer Gewalt
          ausfällt.</template
        >
      </p>
    </div>

    <h2 id="haftungsausschluss" class="title is-4 mt-6">Haftungsausschluss</h2>

    <!-- Wortlaut wie bei den bisherigen Wettkämpfen, ohne das pauschale „keine
         Haftung“: das widersprach der Begrenzung in Punkt 1 -->
    <div class="content">
      <p><strong>Wer startet, erkennt den Haftungsausschluss an.</strong></p>

      <h3 class="is-size-5">Teilnehmererklärung</h3>
      <p>
        Ohne jegliche Einschränkung der Verantwortlichkeit eines Veranstalters
        hinsichtlich der Durchführung des Wettkampfes gebe ich nachstehende
        Erklärung ab:
      </p>
      <ol>
        <li>
          <strong>Bezeichnung der Risiken:</strong> Ich weiß und bin mir voll
          der Gefahren bewusst, welche die Ausübung des oben genannten
          Wettkampfes beinhaltet. Ich erkenne, dass mit Anstreben
          ausgezeichneter Leistungen ein Risiko verbunden ist, welches darin
          besteht, dass ich meine physischen Fähigkeiten bis zum absoluten Limit
          erstrecken muss. Ich weiß und akzeptiere, dass mit der Ausübung eines
          solchen Wettkampfsportes Leben und körperliche Sicherheit gefährdet
          sein können. Diese Gefahren drohen jedermann im Wettkampf- und
          Trainingsbereich, insbesondere aus den Umweltbedingungen, technischen
          Ausrüstungen, atmosphärischen Einflüssen sowie natürlichen oder
          künstlichen Hindernissen. Ich bin mir bewusst, dass gewisse Abläufe
          nicht immer vorausgesehen oder unter Kontrolle gehalten und daher auch
          nicht ausgeschaltet oder durch Sicherheitsvorkehrungen präventiv
          verhindert werden können. Die Teilnahme am Wettkampf erfolgt auf
          eigenes Risiko. Die Haftung des Veranstalters und der Wettkampfleitung
          gegenüber den Wettkampfteilnehmern wird auf Vorsatz und grobe
          Fahrlässigkeit begrenzt. Die darüber hinausgehende Haftung ist
          ausgeschlossen.
        </li>
        <li>
          <strong>Risikobereitschaft:</strong> Ich muss selbst beurteilen, ob
          die Wettkampf- oder Trainingsstrecke nach den gegebenen Verhältnissen
          für mich nicht zu schwierig ist. Ich erkläre, dass ich offensichtliche
          Sicherheitsmängel unverzüglich der Rennleitung melden werde.
        </li>
        <li>
          <strong>Persönliche Haftung:</strong> Ich bin mir bewusst, dass ich
          persönlich gegenüber Drittpersonen für Schäden zufolge
          Körperverletzungen oder Sachbeschädigung, welche auf meine Teilnahme
          am Training oder am Wettkampf zurückzuführen sind, haftbar sein kann.
          Ich erkenne an, dass es nicht der Verantwortung des Veranstalters
          unterliegt, meine Ausrüstung zu prüfen oder zu überwachen. Ich
          erkläre, mich mit den jeweiligen Wettkampfbestimmungen vertraut zu
          machen. Ich bestätige, den vorstehenden Haftungsausschluss gelesen zu
          haben.
        </li>
      </ol>

      <h3 class="is-size-5">Unfallversicherung (unverbindliche Information)</h3>
      <p>
        <strong>Freiwillige Feuerwehr:</strong> Für Angehörige der Freiwilligen
        Feuerwehr einschließlich der Jugendfeuerwehr besteht üblicherweise der
        eigene gesetzliche Unfallversicherungsschutz, sofern sie von ihrem
        zuständigen Kommandanten im Rahmen ihres Feuerwehrdienstes zum
        Wettkampf entsandt worden sind.
      </p>
      <p>
        <strong>Werk- und Betriebsfeuerwehr:</strong> Angehörige von Werk- und
        Betriebsfeuerwehren sind üblicherweise dann selbst unfallversichert,
        wenn ihre Teilnahme im Rahmen ihrer beruflichen Tätigkeit gemäß § 2
        Abs. 1 Nr. 1 SGB VII erfolgt. Zuständiger Unfallversicherungsträger ist
        die jeweilige Fachberufsgenossenschaft, bei der das Unternehmen Mitglied
        ist. Es wird empfohlen, den Versicherungsschutz rechtzeitig über den
        Arbeitgeber zu klären.
      </p>
      <p>
        <strong>Berufsfeuerwehr:</strong> Beamtinnen und Beamte der
        Berufsfeuerwehr sind üblicherweise dann selbst unfallversichert, wenn
        ein Unfall anlässlich des Wettkampfes als Dienstunfall im Sinne des
        Beamtenversorgungsgesetzes anzuerkennen ist.
      </p>
    </div>
  </div>
</template>
