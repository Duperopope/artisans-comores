import content from "@/data/content.json";

function IslandWorkshop() {
  return <svg viewBox="0 0 640 590" role="img" aria-label="Illustration originale d’une maison en construction au bord de l’océan, entre les palmiers et le relief des Comores">
    <defs><pattern id="roof" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 16h18" stroke="#f8d3ad" strokeWidth="2"/></pattern><pattern id="masonry" width="50" height="26" patternUnits="userSpaceOnUse"><path d="M0 0h50v26H0M25 0v13M0 13h50" fill="none" stroke="#c1b19b" strokeWidth="1"/></pattern></defs>
    <path d="M30 240C30 90 125 15 310 25S606 99 606 270v235H30Z" fill="#e2ece4"/>
    <circle cx="485" cy="111" r="44" fill="#e9b46b"/>
    <path d="m31 306 105-126 43 23 84-128 71 116 36-22 104 119 133 18v99H31" fill="#b5c8bc"/>
    <path d="m130 306 133-231 28 93 43 23 36-22 104 119" fill="#92afa1"/>
    <path d="M30 317c160-27 352-3 576-8v158H30" fill="#51929a"/>
    <path d="M31 345c161-19 315 13 575-8M31 364c186-18 387 18 575-4M81 384c96-8 225 11 338 4" fill="none" stroke="#a9d2cd" strokeWidth="3"/>
    <path d="m20 458 205-115 405 100-207 139Z" fill="#d5c1a0"/>
    <path d="m30 470 199-101 381 88-184 100Z" fill="#ebdcc0"/>
    <path d="m190 325 173-67 160 76-166 93Z" fill="#d2b88e"/>
    <path d="m188 307 174-64v164l-174 67Z" fill="#f3e5cb"/>
    <path d="m362 243 159 75v164l-159-75Z" fill="#d8c49f"/>
    <path d="m188 307 174-64v164l-174 67Z" fill="url(#masonry)" opacity=".55"/>
    <path d="m169 302 86-124 123 61-16 20Z" fill="#c76843"/>
    <path d="m255 178 165 61 119 85-161-70Z" fill="#a94e31"/>
    <path d="m255 178 165 61 119 85-161-70Z" fill="url(#roof)"/>
    <path d="m169 302 86-124 123 61 161 85" fill="none" stroke="#763d2d" strokeWidth="6" strokeLinejoin="round"/>
    <path d="m217 341 42-16v76l-42 17ZM289 315l43-16v48l-43 17Z" fill="#214950"/>
    <path d="m390 310 37 17v50l-37-17ZM461 343l35 16v50l-35-16Z" fill="#355b5b"/>
    <path d="m237 334 0 75m73-101v48m-21-19 43-16m76 0v50m-18-32 37 17m52-9v50" fill="none" stroke="#c8d8c7" strokeWidth="3"/>
    <path d="m365 427 0-22 147 67v24Z" fill="#b59d7b"/>
    <g fill="none" stroke="#7e664a" strokeWidth="5"><path d="M170 472V303m-31 184V317m0 36 31-13m-31 42 31-13m-31 42 31-13m-31 42 31-13m-31 42 31-13"/><path d="M520 492V300m40 173V319m-40 20 40 19m-40 24 40 19m-40 24 40 19"/><path d="m510 302 60 28m-60 61 60 28"/></g>
    <g stroke="#456b56" strokeLinecap="round"><path d="M91 419q24-89 5-176" fill="none" stroke="#86684b" strokeWidth="12"/><path d="M96 247q-45-57-79-14 40-9 79 14M96 247q26-72 74-46-47 8-74 46M96 247q-22-81-60-61 36 17 60 61M96 247q66-37 85 10-49-25-85-10M96 247q-50-10-60 45 26-32 60-45" fill="#456b56" strokeWidth="3"/></g>
    <g fill="#4d735d"><path d="M549 491q-7-56 26-74-7 47-26 74M549 491q-40-21-39-56 29 13 39 56M549 491q15-26 44-25-10 21-44 25"/><path d="M84 479q-34-21-32-53 28 18 32 53m0 0q1-49 27-62-4 42-27 62"/></g>
    <g><path d="m298 453 25 10-5 34-28-10Z" fill="#b45937"/><ellipse cx="311" cy="454" rx="14" ry="5" fill="#e0b68a"/><path d="m290 488 31 12 33-16-29-12Z" fill="#c5a27c"/><path d="m324 471 29 11v-13l-29-11Z" fill="#e6c19a"/><path d="m324 458 29 11 26-12-29-10Z" fill="#edcfa9"/></g>

  </svg>;
}

export default function Hero() {
  const c = content.hero;
  return <section className="island-hero" aria-label="Section principale">
    <div className="container-custom island-composition">
      <div className="island-copy">

        <h1>Construire et rénover<br/><em>aux Comores.</em></h1>
        <p className="island-intro">Une maison à imaginer, un espace à rénover. Explorez les métiers du bâtiment aux Comores et préparez votre projet, à votre rythme.</p>
        <div className="island-actions"><a href="#contact" className="btn-primary">{c.cta1Text}<span aria-hidden="true">↗</span></a><a href="#services" className="island-secondary">{c.cta2Text}<span aria-hidden="true">↓</span></a></div>
        <div className="island-caption"><p>Quatre métiers à découvrir.<br/><span>Des exemples fictifs pour préciser vos envies.</span></p></div>
      </div>
      <div className="island-art"><IslandWorkshop/></div>
    </div>
  </section>;
}
