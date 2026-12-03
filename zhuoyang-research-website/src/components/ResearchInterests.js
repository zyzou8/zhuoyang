const SLIDES_URL = "https://pennstateoffice365-my.sharepoint.com/:p:/g/personal/zbz5399_psu_edu/IQBX5p45CmqoSLNRWOJQDIs9AY6lhEJyadOaz4b4akdfok0?e=Ipw1vY";

export default function ResearchInterests() {
  const interests = [
    {
      area: "AI for Research",
      description: "Making LLMs reliable research assistants: multi-agent systems that give valid, specific, and prioritized feedback on scientific papers (DIAGPaper, AAAR-1.0)."
    },
    {
      area: "Insight Provenance",
      description: "Going beyond who wrote the text to who contributed the insight: detecting whether an idea came from a human, an LLM, or both (Who Wrote It Is Not Enough)."
    },
    {
      area: "Idea Protection & Safe AI Reviewing",
      description: "Studying whether unpublished ideas leak to other users through AI assistants, and building AI reviewing tools that are safe on confidential submissions."
    }
  ];

  return (
    <section id="research-interests" className="my-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 border-b border-gray-200 pb-2">Research Interests</h2>

      <p className="mb-4">
        My research asks how AI is reshaping academic research. On the opportunity side, I study how LLMs can help
        researchers do better work. On the challenge side, I study how to keep the quality, credit, and ownership of
        research when AI is involved.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {interests.map((interest, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{interest.area}</h3>
            <p>{interest.description}</p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-sm text-gray-600">
        Interested in my research? See the slides from my comprehensive exam talk,{' '}
        <a href={SLIDES_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-gray-900 hover:underline">
          Reshaping Academic Research with AI
        </a>
        .
      </p>
    </section>
  );
}
