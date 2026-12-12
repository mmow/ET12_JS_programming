const OurStory = () => {
    return (
        <main className="content-page" id="top">
            <section className="story-hero">
                <p className="eyebrow">OUR STORY</p>
                <h1>Beauty with intention.</h1>
                <p>
                    Mira began with a simple belief: everyday beauty rituals should feel
                    thoughtful, effective, and naturally expressive.
                </p>
            </section>
            <section className="promise" aria-label="Our values">
                <details className="promise-value">
                    <summary>Clean formulas</summary>
                    <p>Thoughtfully selected ingredients for a simple, comfortable everyday ritual.</p>
                </details>
                <details className="promise-value">
                    <summary>Considered design</summary>
                    <p>Calm, functional essentials designed to fit naturally into your routine.</p>
                </details>
                <details className="promise-value">
                    <summary>Visible results</summary>
                    <p>High-performing essentials that leave skin feeling nourished and looking radiant.</p>
                </details>
            </section>
        </main>
    );
};

export default OurStory;
