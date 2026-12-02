import SmartDisplayIcon from '@mui/icons-material/SmartDisplay';
import { useState } from 'react';
import { useTranslation } from '../../i18n/context';
import DetailDialog from '../DetailDialog/DetailDialog';
import { useDeepLinkedItem } from '../DetailDialog/useDeepLinkedItem';
import { navbarContainerClasses } from '../layout';
import Pagination from '../Pagination/Pagination';
import Talk, { TalkLinks, TalkProps } from './Talk';

const talks: TalkProps[] = [
  {
    image: 'events/DevFest-2026-agentic-engineering.jpg',
    prefix: '🇮🇹 Speaker:',
    title: 'DevFest 2026 - Agentic Engineering and RPAC workflow',
    slides: 'https://slides.com/stefanoborzi/code-1ec50d/fullscreen',
    github: 'https://github.com/eai-org/agent-toolkit/',
    event:
      'https://gdg.community.dev/v0/forum/devfest-catania-2026-2060927/topic/devfest-catania-2026-programma-6530/',
  },
  {
    image: 'events/PythonCatania-ai-py-skills.png',
    prefix: '🇮🇹 Speaker:',
    title: 'PythonCatania - AI py skills',
    slides: 'https://slides.com/stefanoborzi/code-e7d3ed/fullscreen#/2',
    github: 'https://github.com/PythonCatania/ai-py-skills',
    event: 'https://www.meetup.com/python-catania/events/316796896/',
  },
  {
    image: 'events/PythonCatania-multithreading.jpg',
    prefix: '🇮🇹 Speaker:',
    title: 'PythonCatania - multithreading',
    slides: 'https://slides.com/stefanoborzi/code-e7d3ed/fullscreen#/1',
    github: 'https://github.com/Helias/PythonCatania-multithreading',
    event: 'https://www.meetup.com/python-catania/events/312066711/?eventOrigin=group_past_events',
  },
  {
    image: 'events/PythonCatania-extendibility.png',
    prefix: '🇮🇹 Speaker:',
    title: 'PythonCatania - extendibility',
    slides: 'https://slides.com/stefanoborzi/code-e7d3ed/fullscreen',
    github: 'https://github.com/Helias/PythonCatania-extendibility',
    event: 'https://www.meetup.com/python-catania/events/311306942/?eventOrigin=group_past_events',
  },
  {
    image: 'events/Secure-Systems-and-programmable-networks.png',
    prefix: '🇮🇹 Speaker:',
    title: 'GitHub & CI/CD per la sicurezza del codice',
    slides: 'https://github.com/UNICT-Quality-Development/fuzz-test-example/tree/main/docs',
    github: 'https://github.com/UNICT-Quality-Development/fuzz-test-example',
    event:
      'https://web.dmi.unict.it/it/corsi/l-31/secure-systems-and-programmable-networks-tools-future',
  },
  {
    image: 'events/Audio Processing - ffmpeg.png',
    prefix: '🇮🇹 Speaker:',
    title: 'Audio Processing - ffmpeg',
    slides:
      'https://docs.google.com/presentation/d/1ceUX4WljWVmqa5pcHsuDjD03nMMKC5E8tGjCu5bIEtg/edit?usp=sharing',
    github: 'https://github.com/audio-processing-unict/scripts-esercitazione',
  },
  {
    image: 'events/Audio Processing.png',
    prefix: '🇮🇹 Speaker:',
    title: 'Audio Processing - Segnali Audio e Rumori',
    slides:
      'https://docs.google.com/presentation/d/1rl3Pxpoemba_9ixFcoITlq17xBu3NQIa3TLxu0n2vmc/edit?usp=sharing',
    github: 'https://github.com/audio-processing-unict/scripts-esercitazione',
  },
  {
    image: 'events/DevFest 2022 - Tasti rapidi e dove trovarli.png',
    prefix: '🇮🇹 Speaker:',
    title: 'DevFest 2022 - Tasti rapidi e dove trovarli',
    slides:
      'https://docs.google.com/presentation/d/14W9YF5uAKUQrbkn23tKyzEz0NVTZ66V2mIre3_11qog/edit?usp=sharing',
    event:
      'https://www.facebook.com/gdgcatania/posts/pfbid0ezzEnr7uTxRx7ouaGPB56sNqxWeYsQ7yDUfKVtBUfnUJhmc8va2L4gqN3i92fVHnl',
  },
  {
    image: 'events/gdg-panel.png',
    prefix: '🇮🇹 Panel:',
    title: 'Best practices and quality code - GDG Catania DevFest 2022',
    event:
      'https://www.facebook.com/gdgcatania/posts/pfbid0PdqH75Uwy82XysZfVr7sWCA7uesqv2c9RbGm4QRrfynKjiDodshdzrcsuYpHVMznl',
  },
  {
    image: 'events/opendatasicilia.png',
    prefix: '🇮🇹 Speaker:',
    title: 'Raduno OpenDataSicilia 2022 - Manipolare ed affinare dati pubblici',
    slides:
      'https://docs.google.com/presentation/d/1pk2VfGVBbdDXMH6BDaF4F578hsN9lpsOHZZAamxvT-A/edit?usp=sharing',
    event: 'https://ods2022.opendatasicilia.it/',
    video: 'https://www.youtube.com/watch?v=aUnRy4Rin8Q&t=24675s',
    website: 'https://ods2022.opendatasicilia.it/',
  },
  {
    image: 'events/synthetic-direction.png',
    prefix: '🇬🇧 Speaker:',
    title: 'Is synthetic voice detection research going into the right direction?',
    slides:
      'https://docs.google.com/presentation/d/1QAsu23wY42qw67ZuxogfAD5IqkigHKVR_bV4v1gsm6A/edit?usp=sharing',
    event: 'https://sites.google.com/view/mediaforensics2022/',
    website:
      'https://unict-dmi.github.io/saturday-morning-snippets/programma/storia-sistemi-operativi/',
  },
  {
    image: 'events/history-SO.png',
    prefix: '🇮🇹 Speaker:',
    title: 'Saturday Morning Snippets - History of Operating Systems',
    slides:
      'https://docs.google.com/presentation/d/16m6V5c3kBHu0tSLtHvF0VzINA_pRE8iInUaq9nr7ORg/edit?usp=sharing',
    event: 'https://unict-dmi.github.io/saturday-morning-snippets/',
    video: 'https://www.youtube.com/watch?v=lKz4mJjNQxI',
    website:
      'https://unict-dmi.github.io/saturday-morning-snippets/programma/storia-sistemi-operativi/',
  },
  {
    image: 'events/report-generazioney.jpeg',
    prefix: '🇮🇹 Speaker:',
    title: 'GenerazioneY Report - Sicily Social Network Report',
    slides:
      'https://docs.google.com/presentation/d/1UCCJ6_Z-gR0qe9m7zBhhtR6MUClM9bdZWbtL_6lc2j8/edit?usp=sharing',
    event:
      'https://www.facebook.com/valentina.sapuppo.75/posts/pfbid02TPvcXpRpLDB3e3yrcJusd4r244kdeTaCP46kwsZHsESgeitK4KwCsnC1chxeGteXl?__cft__%5B0%5D=AZWoD4LAv6Aqi2uOuml6A9kVLidzOPNsZr2bsDuKZAFEnQYYW4nfz2m0X-ptxdatAzECYyhKg8EIziSNxR0S5VrAkuvBBDdoxiXUdvblHTV2L622IOMVPdlYIHf8XerBtyflT9of-gOe-m6jP9L1iniXNyi01WT65NlbuPJrI50Ou5lOZqyTllyCO8f4A3G5JdA&__tn__=%252CO%252CP-R',
    website: 'https://helias.github.io/GY-SocialPresentation/',
    github: 'https://github.com/Helias/GY-SocialPresentation',
  },
  {
    image: 'events/linuxday.jpg',
    prefix: '🇮🇹 Speaker:',
    title: 'Linux Day - Debian-based distros',
    slides:
      'https://docs.google.com/presentation/d/1f9P4tJfr2dluD6VxyrUDO8Ut3N6f0SRQGN87SR6y-bc/edit',
    event: 'https://www.catania.linux.it/2019/11/22/evento_linuxday2019_reloaded.html',
  },
  {
    image: 'events/devfest18-dec.jpg',
    prefix: '🇮🇹 Speaker:',
    title: 'Telegram Bot Talk and Workshop at the Google DevFest 2018',
    slides: 'https://prezi.com/view/AluIOuBoblmABtfK7nDG/',
    event:
      'https://discover.events.com/it/sicilia/catania/e/business/gdg-devfest-catania-2018-citta-scienza-281148439',
  },
  {
    image: 'events/devfest-med-nov-2017.jpg',
    prefix: '🇮🇹 Speaker:',
    title: 'Telegram Bot Talk at the Google DevFest 2017',
    slides: 'https://prezi.com/view/AluIOuBoblmABtfK7nDG/',
    video: 'https://www.youtube.com/watch?v=3ZGBiTUDDgU&t=7811s',
    event:
      'https://web.facebook.com/events/511846149196052/?post_id=522179188162748&view=permalink&_rdc=1&_rdr#',
  },
  {
    image: 'events/gdg-io-may-2017.jpg',
    prefix: '🇮🇹 Speaker:',
    title: 'Telegram Bot Workshop - Google I/O Extended at the GDG in Catania',
    slides: 'https://prezi.com/view/AluIOuBoblmABtfK7nDG/',
    video: 'https://www.youtube.com/watch?v=_T_bvtKm3a8',
    interview: 'https://www.radiostartmeup.it/49-bot-perche-non-potrai-piu-farne-meno/',
    event:
      'https://web.facebook.com/gdgcatania/posts/pfbid0RTL6trZEmwLJYXqesWbcxdbKWCvUjtUqXMyL8j6fE8A4JajvDzTZsuu2tyFxTZGfl?_rdc=1&_rdr#',
  },
];

const getTalkTitle = (talk: TalkProps): string => talk.title;

export default function Events(): JSX.Element {
  const { t } = useTranslation();
  const [onlyVideo, setOnlyVideo] = useState(false);
  const [onlyGithub, setOnlyGithub] = useState(false);

  const filteredTalks = talks.filter(
    (talk) => (!onlyVideo || talk.video) && (!onlyGithub || talk.github),
  );

  const {
    selected: selectedTalk,
    open: openTalk,
    close: closeTalk,
    prev: prevTalk,
    next: nextTalk,
  } = useDeepLinkedItem('event', talks, getTalkTitle, filteredTalks);

  return (
    <div id="events" className="pt-[50px]">
      <div className="bg-[url('/events/events.jpg')] bg-fixed bg-cover">
        <div className="bg-[rgba(0,0,0,0.5)] pb-4">
          <Pagination
            items={filteredTalks}
            barClassName="mb-4 border-t-2 border-white"
            barContentClassName={navbarContainerClasses}
            controls={
              <>
                <h2 className="text-2xl md:text-3xl text-white">{t('events.title')}</h2>

                <div className="flex flex-wrap items-center gap-6 text-white text-lg">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={onlyVideo}
                      onChange={(e) => setOnlyVideo(e.target.checked)}
                      className="h-5 w-5 cursor-pointer accent-red-600"
                    />
                    <SmartDisplayIcon className="text-red-600" />
                    <span>{t('events.filter.video')}</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={onlyGithub}
                      onChange={(e) => setOnlyGithub(e.target.checked)}
                      className="h-5 w-5 cursor-pointer accent-red-600"
                    />
                    <i className="devicon-github-original align-middle text-2xl"></i>
                    <span>{t('events.filter.github')}</span>
                  </label>
                </div>
              </>
            }
            resetKey={`${onlyVideo}-${onlyGithub}`}
          >
            {(currentTalks) => (
              <div className={navbarContainerClasses}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {currentTalks.map((talk) => (
                    <Talk key={talk.title} {...talk} onOpen={() => openTalk(talk)} />
                  ))}
                </div>
              </div>
            )}
          </Pagination>
        </div>
      </div>

      {selectedTalk && (
        <DetailDialog
          onClose={closeTalk}
          onPrev={prevTalk}
          onNext={nextTalk}
          title={
            <>
              <strong className="text-red-300">{t(selectedTalk.prefix)}</strong>{' '}
              {t(selectedTalk.title)}
            </>
          }
          image={selectedTalk.image}
          imageAlt={t(selectedTalk.title)}
        >
          {selectedTalk.description && (
            <p className="whitespace-pre-line">{t(selectedTalk.description)}</p>
          )}
          <TalkLinks {...selectedTalk} className="[&_a:hover]:text-red-700" />
        </DetailDialog>
      )}
    </div>
  );
}
