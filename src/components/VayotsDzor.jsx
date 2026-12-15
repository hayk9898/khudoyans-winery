
import { useTranslation } from 'react-i18next';
import './VayotsDzor.css';

function VayotsDzor() {
    const { t } = useTranslation();

    const places = [
        {
            id: 'ditivan',
            image: '/images/heritage/ditivan.png'
        },
        {
            id: 'areniCave',
            image: '/images/heritage/areni-cave.png'
        },
        {
            id: 'smbataberd',
            image: '/images/heritage/smbataberd.png'
        },
        {
            id: 'jermuk',
            image: '/images/heritage/jermuk.png'
        },
        {
            id: 'herherLake',
            image: '/images/heritage/herher.png'
        },
        {
            id: 'spitakavor',
            image: '/images/heritage/spitakavor.png'
        },
        {
            id: 'vayotsSar',
            image: '/images/heritage/vayots-sar.png'
        },
        {
            id: 'gndevank',
            image: '/images/heritage/gndevank.png'
        },
        {
            id: 'shativank',
            image: '/images/heritage/shativank.png'
        },
        {
            id: 'herherWaterfall',
            image: '/images/heritage/herher-waterfall.png'
        },
        {
            id: 'gnishikCanyon',
            image: '/images/heritage/gnishik-canyon.png'
        },
        {
            id: 'aratesMonastery',
            image: '/images/heritage/arates-monastery.png'
        },
        {
            id: 'tukhManuk',
            image: '/images/heritage/tukh-manuk.png'
        },
        {
            id: 'martirosChurch',
            image: '/images/heritage/martiros-church.png'
        },
        {
            id: 'orbelyanCaravanserai',
            image: '/images/heritage/orbelyan-caravanserai.png'
        },
        {
            id: 'tanahat',
            image: '/images/heritage/tanahat.png'
        },
        {
            id: 'proshaberd',
            image: '/images/heritage/proshaberd.png'
        },
        {
            id: 'jrovank',
            image: '/images/heritage/jrovank.png'
        },
        {
            id: 'tsaghatsKar',
            image: '/images/heritage/tsaghats-kar.png'
        },
        {
            id: 'gladzorUniversity',
            image: '/images/heritage/gladzor-university.png'
        }
    ];

    return (
        <section className="heritage-section" id="vayots-dzor">

            <div className="heritage-heading">

                <h2>{t('vayotsDzor.heading')}</h2>

                <div className="heritage-line"></div>

                <p className="heritage-intro">
                    {t('vayotsDzor.intro')}
                </p>

            </div>

            <div className="heritage-featured">

                <article className="heritage-main-card">
                    <img
                        src="/images/heritage/shresti-mountain.png"
                        alt={t('vayotsDzor.featured.shresti.title')}
                    />

                    <div className="heritage-card-content">
                        <h3>
                            {t('vayotsDzor.featured.shresti.title')}
                        </h3>

                        <p>
                            {t('vayotsDzor.featured.shresti.description')}
                        </p>
                    </div>
                </article>

                <article className="heritage-main-card">
                    <img
                        src="/images/heritage/noravank.png"
                        alt={t('vayotsDzor.featured.noravank.title')}
                    />

                    <div className="heritage-card-content">
                        <h3>
                            {t('vayotsDzor.featured.noravank.title')}
                        </h3>

                        <p>
                            {t('vayotsDzor.featured.noravank.description')}
                        </p>
                    </div>
                </article>

            </div>

            <div className="heritage-grid">

                {places.map((place) => (
                    <article
                        className="heritage-small-card"
                        key={place.id}
                    >
                        <img
                            src={place.image}
                            alt={t(`vayotsDzor.places.${place.id}.title`)}
                            loading="lazy"
                        />

                        <div>
                            <h4>
                                {t(`vayotsDzor.places.${place.id}.title`)}
                            </h4>

                            <p>
                                {t(`vayotsDzor.places.${place.id}.description`)}
                            </p>
                        </div>
                    </article>
                ))}

            </div>

            <div className="heritage-future">

                <h3>
                    {t('vayotsDzor.future.title')}
                </h3>

                <p>
                    {t('vayotsDzor.future.p1')}
                </p>

                <p>
                    {t('vayotsDzor.future.p2')}
                </p>

            </div>

        </section>
    );
}

export default VayotsDzor;
