const Journal = () => {
    const articles = [
        {
            title: 'The art of an easy morning routine',
            category: 'RITUALS',
            story: 'Keep your morning ritual simple: cleanse gently, add a layer of hydration, and finish with the products that help you feel ready for the day. A few thoughtful steps can make a routine feel calm and easy to repeat.',
        },
        {
            title: 'How to build a thoughtful skincare shelf',
            category: 'GUIDES',
            story: 'A considered skincare shelf starts with a few dependable essentials. Choose products for your skin’s needs, give each one a clear place in your routine, and add something new only when you know what it brings.',
        },
        {
            title: 'Natural radiance, without the guesswork',
            category: 'BEAUTY NOTES',
            story: 'Natural radiance is less about adding more and more about finding a comfortable balance. Lightweight layers and a little patience let your skin’s own texture show through.',
        },
    ];

    return (
        <main className="content-page" id="top">
            <section className="journal-page">
                <p className="eyebrow">THE JOURNAL</p>
                <h1>Notes on beauty and ritual</h1>
                <div className="journal-grid">
                    {articles.map((article) => (
                        <article className="journal-card" key={article.title}>
                            <p className="eyebrow">{article.category}</p>
                            <h2>{article.title}</h2>
                            <details className="journal-story">
                                <summary>Read story <span aria-hidden="true">→</span></summary>
                                <p>{article.story}</p>
                            </details>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default Journal;
