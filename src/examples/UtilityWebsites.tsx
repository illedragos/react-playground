import { Box, Typography, Card, CardContent, Link, List } from "@mui/material";

interface Website {
  website: string;
  description: string;
}

const utilityWebsites: Website[] = [
  {
    website: "https://roadmap.sh/",
    description:
      "Interactive learning roadmaps and guides for software developers.",
  },
  {
    website: "https://github.com/public-apis/public-apis",
    description: "A curated list of free public APIs for developers.",
  },
  {
    website: "https://skills.sh/",
    description: "Skill-based learning tracks to improve developer abilities.",
  },
  {
    website: "https://squoosh.app/",
    description: "Free online image compression tool for optimizing images.",
  },
  {
    website: "https://visualgo.net/",
    description:
      "VisuAlgo: step-by-step animations of data structures and algorithms (hash tables, sorting, linked lists, BST, heap, graph traversal).",
  },
  {
    website: "https://csvistool.com/",
    description:
      "CS 1332 Visualization Tool: visualizer for lists, queues, BST, AVL, heap, skip list, sorting and graphs; an alternative to VisuAlgo.",
  },
  {
    website:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/",
    description:
      "MIT 6.006 Introduction to Algorithms (Fall 2011): full university course with lectures on algorithms, complexity, hashing, sorting and graphs (videos also on YouTube).",
  },
];

export default function UtilityWebsites() {
  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Utility Websites
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        A curated collection of useful developer resources and tools.
      </Typography>

      <List sx={{ width: "100%" }}>
        {utilityWebsites.map((item, index) => (
          <Card key={index} sx={{ mb: 2 }}>
            <CardContent>
              <Link
                href={item.website}
                target="_blank"
                rel="noopener noreferrer"
                underline="hover"
                sx={{
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  display: "block",
                  mb: 1,
                }}
              >
                {item.website}
              </Link>
              <Typography variant="body2" color="text.secondary">
                {item.description}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </List>
    </Box>
  );
}
