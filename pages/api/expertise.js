const expertise = [
      {
        id: 0,
        title: 'AI Engineering & Automation',
        desc: 'Experienced in building AI-powered applications and intelligent automation solutions using Generative AI, Large Language Models (LLMs), OpenAI APIs, Claude, Prompt Engineering, AI Agents, MCP, and Retrieval-Augmented Generation (RAG). Skilled in integrating AI capabilities into web applications, developing AI-driven workflows, and automating business processes using n8n and multiple AI development tools.'
    },
    {
        id: 1,
        title: 'Full Stack Development',
        desc: 'I am a skilled Full stack developer with extensive experience in building robust web applications using Html,Css, MySql,Firebase, React.js, Next Js, and Php. I possess a strong understanding of server-side rendering, API integration, and database management. With my expertise, I can deliver dynamic and efficient web solutions tailored to meet the unique requirements of clients.',
    },
    {
        id: 2,
        title: 'Designing (UI/UX)',
        desc: 'I am proficient in using design software such as Figma, Canva, Adobe PS, and Coral. Designing is my passion, and it has allowed me to continue to develop my creative skills and grow in the field.',
    },
 
    // {
    //     id: 4,
    //     title: 'Open Source Contributor',
    //     desc: "Open Source is the future. I usually take some time on weekend and contribute into opensource project. It gives me opportunity to learn from best developer's practices and also gives me a chance to help others and contribute into the community for the good.",
    // },
]

export default function handler(req, res) {
    res.status(200).json(expertise)
}
