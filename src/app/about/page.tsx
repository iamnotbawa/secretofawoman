export const metadata={title:"About us"};

export default function Page(){
  return (
    <div className="page about-page">
      <p className="eyebrow">Our story</p>
      <h1>Meet the woman behind the brand</h1>
      <div className="about-story">
        <div className="about-owner-image">
          <img src="/images/hj-zainab-muktar-uhwache.jpg" alt="HJ Zainab Muktar Uhwache, owner of Secret of a Woman" />
        </div>
        <div className="about-owner-copy">
          <p className="about-name">HJ Zainab Muktar Uhwache</p>
          <p>
            Founder and owner of Secret of a Woman, HJ Zainab Muktar Uhwache brings together a rich heritage rooted in Niger and Sokoto State, Nigeria.
          </p>
          <p>
            Her mixed heritage, cultural warmth and personal commitment to women&apos;s wellbeing inspired the vision behind Secret of a Woman: creating a thoughtful, trusted space where women can discover herbal wellness products and make informed choices about their care.
          </p>
          <p>
            The brand is guided by honesty, dignity and personal service. Every product, description and recommendation is approached with care, so customers feel respected, heard and confident throughout their wellness journey.
          </p>
        </div>
      </div>
      <div className="about-values content-card">
        <div>
          <p className="eyebrow">Our purpose</p>
          <h2>Wellness with care</h2>
        </div>
        <div>
          <p>Care, clarity and personal service guide everything we do. Product descriptions, ingredients, usage instructions and precautions are shared only after verified information is available.</p>
        </div>
      </div>
    </div>
  );
}
