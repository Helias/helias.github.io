import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DescriptionIcon from '@mui/icons-material/Description';
import LanguageIcon from '@mui/icons-material/Language';
import MicIcon from '@mui/icons-material/Mic';
import SmartDisplayIcon from '@mui/icons-material/SmartDisplay';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import { useTranslation } from '../../i18n/context';

export interface TalkLinksProps {
  slides?: string;
  video?: string;
  interview?: string;
  event?: string;
  github?: string;
  website?: string;
}

export interface TalkProps extends TalkLinksProps {
  image: string;
  title: string;
  prefix: string;
  description?: string;
}

export function TalkLinks({
  slides,
  video,
  interview,
  event,
  github,
  website,
  className = '',
}: TalkLinksProps & { className?: string }): JSX.Element {
  const { t } = useTranslation();

  return (
    <div className={`text-white text-center ${className}`}>
      {slides && (
        <a href={slides} target="_blank" className="hover:text-gray-400">
          <DescriptionIcon className="align-top" />
          <span className="underline">{t('talk.slides')}</span>
        </a>
      )}
      {slides && video && ' - '}
      {video && (
        <a href={video} target="_blank" className="hover:text-gray-400">
          <SmartDisplayIcon className="text-red-600" />{' '}
          <span className="underline">{t('talk.video')}</span>
        </a>
      )}
      {slides && interview && ' - '}
      {interview && (
        <a href={interview} target="_blank" className="hover:text-gray-400">
          <MicIcon className="text-gray-500" />{' '}
          <span className="underline">{t('talk.interview')} </span>
        </a>
      )}
      {slides && event && ' - '}
      {event && (
        <a href={event} target="_blank" className="hover:text-gray-400">
          <CalendarMonthIcon /> <span className="underline">{t('talk.event')}</span>
        </a>
      )}
      {(event || slides) && github && ' - '}
      {github && (
        <a href={github} target="_blank" className="hover:text-gray-400">
          <i className="devicon-github-original align-middle py-2 text-2xl"></i>{' '}
          <span className="underline">{t('talk.github')}</span>
        </a>
      )}
      {(github || event) && website && ' - '}
      {website && (
        <a href={website} target="_blank" className="hover:text-gray-400">
          <LanguageIcon /> <span className="underline">{t('talk.website')}</span>
        </a>
      )}
    </div>
  );
}

export default function Talk({
  image,
  prefix,
  title,
  onOpen,
  ...links
}: TalkProps & { onOpen: () => void }): JSX.Element {
  const { t } = useTranslation();

  return (
    <div className="col-span-1 flex flex-col border p-4 bg-gray-800 h-88">
      <h3 className="text-white text-lg leading-snug">
        <strong className="text-red-300">{t(prefix)}</strong> {t(title)}
      </h3>

      <button
        type="button"
        onClick={onOpen}
        aria-label={`${t('dialog.openDetails')}: ${t(title)}`}
        className="group relative mt-2 flex-1 min-h-10 cursor-zoom-in outline-offset-2 hover:outline-2 hover:outline-gray-400 focus-visible:outline-2 focus-visible:outline-red-400"
      >
        <img src={image} alt={t(title)} className="absolute inset-0 h-full w-full object-contain" />
        <ZoomInIcon className="absolute right-1 bottom-1 rounded-full bg-black/60 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
      </button>

      <TalkLinks {...links} className="mt-2" />
    </div>
  );
}
