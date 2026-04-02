function PageBanner({ title, subtitle, image }) {
  return (
    <section className="page-banner" aria-label={title}>
      {image && <img src={image} alt="" className="page-banner-img" />}
      <div className="page-banner-overlay" />
      <div className="page-banner-content">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}

export default PageBanner;

