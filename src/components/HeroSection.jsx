function HeroSection ({title, description, buttonText, media, isVideo}) {
    return (
        <section className="hero">
            {isVideo ? (
                <video src={media} autoPlay loop muted className="bg-media"/>
            ) : (
                <img src={media} alt="bg" className="bg-media" />
            )}

            <div className="overlay"/>
            <div className="content">
                <h1>{title}</h1>
                <p>{description}</p>
                <button>{buttonText}</button>
            </div>
        </section>
    );
}

export default HeroSection;