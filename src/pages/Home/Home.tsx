import { Link } from "react-router-dom";
import "./Home.css";
import { PublicationEntry } from "../../components/PublicationEntry/PublicationEntry";
import { Title, Text } from "@mantine/core";
import { HeroBanner } from "../../components/HeroBanner/HeroBanner";

// Helper function to abbreviate author lists
const abbreviateAuthors = (authors: string, maxAuthors: number = 2): string => {
  // Handle "et al." format - just remove initials from the first author
  if (authors.includes(' et al.')) {
    const firstAuthor = authors.replace(' et al.', '').trim();
    const parts = firstAuthor.split(/\s+/);
    const lastName = parts[parts.length - 1];
    return `${lastName} et al.`;
  }

  // Handle both comma and ampersand separators
  const authorList = authors.split(/,\s*|\s*&\s*/).filter(author => author.trim() !== '');

  // Extract last name from author (remove initials)
  const getLastName = (author: string) => {
    const parts = author.trim().split(/\s+/);
    return parts[parts.length - 1]; // Get the last part (last name)
  };

  if (authorList.length <= maxAuthors) {
    // For 2 or fewer authors, remove initials but keep all names
    return authorList.map(getLastName).join(' & ');
  }

  // Find the first author that contains "Serre" or "T. Serre"
  const serreIndex = authorList.findIndex(author => 
    author.toLowerCase().includes('serre') || author.toLowerCase().includes('t. serre')
  );

  if (serreIndex === 0) {
    // Serre is first author
    return `${getLastName(authorList[0])} et al.`;
  } else {
    // Serre is not first author or not found, just show first author + et al.
    return `${getLastName(authorList[0])} et al.`;
  }
};

// Curated research selected by Thomas; independent of publication date.
const selectedPapers = [
  {
    "title": "Better artificial intelligence does not mean better models of biology",
    "url": "https://www.cell.com/trends/cognitive-sciences/fulltext/S1364-6613(25)00349-3",
    "journal": "Trends in Cognitive Sciences",
    "year": "2026",
    "authors": "D. Linsley, P. Feng & T. Serre"
  },
  {
    "title": "From prediction to understanding: Will AI foundation models transform brain science?",
    "url": "https://www.sciencedirect.com/science/article/abs/pii/S0896627325007524",
    "journal": "Neuron",
    "year": "2025",
    "authors": "T. Serre & E. Pavlick"
  },
  {
    "title": "Feature binding in biological and artificial vision",
    "url": "https://www.cell.com/trends/cognitive-sciences/abstract/S1364-6613(25)00232-3",
    "journal": "Trends in Cognitive Sciences",
    "year": "2026",
    "authors": "P. Roelfsema & T. Serre"
  },
  {
    "title": "The 3D-PC: A benchmark for visual perspective taking in humans and machines",
    "url": "https://openreview.net/forum?id=UIFAJZ22ZF",
    "journal": "International Conference on Learning Representations",
    "year": "2025",
    "authors": "D. Linsley et al."
  }
];

export function Home() {

  return (
    <div className="home-container">
      <HeroBanner
        title="Serre Lab"
        subtitle={(
          <div className="home-hero-subtitle">
            <Text className="home-hero-line">Nancy G. Zimmerman Center for Computational Brain Science</Text>
            <Text className="home-hero-line">Robert J. and Nancy D. Carney Institute for Brain Science</Text>
            <Text className="home-hero-line">Cognitive & Psychological Sciences and Computer Science Depts</Text>
            <Text className="home-hero-line">Brown University</Text>
          </div>
        )}
        backgroundImage="/metcalf.webp"
      />

      <div className="home-content lab-introduction">
        <Title order={2} className="section-title">How do brains and machines see?</Title>
        <Text>
          When a person and a neural network both recognize a bird, do they use the same clues?
          We are a NeuroAI lab at Brown University, led by <a href="https://thomas-serre.com/">Thomas Serre</a>,
          and we combine vision science, computational neuroscience and machine learning to find out.
        </Text>
        <Text>
          In ClickMe, people mark the parts of an image that help them identify an object.
          We use those maps to train models to look for the same features.
        </Text>
        <Text>
          For an overview, watch Thomas’s CVPR 2026 keynote,{" "}
          <a href="https://www.youtube.com/watch?v=tjn2MW0d8K8&t=7185s" target="_blank" rel="noopener noreferrer">Scaling laws vs. neural laws: Toward more natural artificial vision<span className="sr-only"> (YouTube, opens in new tab)</span></a>.
        </Text>
        <Text>
          Students and postdocs who want to work with us should start with the <Link to="/join">join the lab</Link> page and its research interest form, not an email: we cannot answer individual enquiries.
        </Text>
        <p><Link to="/research">Explore our research</Link> · <Link to="/publications">Read our papers</Link> · <Link to="/people">Meet the lab</Link> · <Link to="/join">Join the lab</Link></p>
      </div>

      {/* Selected Publications Section */}
      <div
        className="recent-highlights-section"
      >
        <Title order={2} className="section-title">Selected publications</Title>
        <ul className="publication-list home-publication-list selected-publications-list">
          {selectedPapers.map((paper) => (
            <li key={paper.url} className="publication-item">
              <PublicationEntry {...paper} authors={abbreviateAuthors(paper.authors)} />
            </li>
          ))}
        </ul>
        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <Link to="/publications" className="body-text" style={{ color: "var(--color-primary)", textDecoration: "none", fontWeight: 600 }}>
            View all publications →
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div
        className="home-content"
      >
        <div>
          <Text>
            We are based in the{" "}
            <a href="https://carney.brown.edu/" target="_blank" rel="noopener noreferrer">Carney Institute for Brain Science<span className="sr-only"> (opens in new tab)</span></a> and the{" "}
            <a href="https://ccbs.carney.brown.edu/" target="_blank" rel="noopener noreferrer">Nancy G. Zimmerman Center for Computational Brain Science<span className="sr-only"> (opens in new tab)</span></a>{" "}
            at Brown University, and collaborate with the{" "}
            <a href="https://ccv.brown.edu/" target="_blank" rel="noopener noreferrer">Center for Computation and Visualization<span className="sr-only"> (opens in new tab)</span></a>.
          </Text>
        </div>

        {/* Funding Section */}
        <div>
          <Title order={2} className="section-title" style={{ marginTop: "2rem" }}>
            Funding
          </Title>
        </div>
        <div>
          <Text>
            Our work is supported by ONR, NSF, NIH, DOE, the NSF ARIA Institute and ANITI, with computing from the Carney Condo, Google’s TPU Research Cloud and the AMD University Program. Grant details are on the <Link to="/research">Research page</Link>.
          </Text>
        </div>
      </div>

    </div>
  );
}
