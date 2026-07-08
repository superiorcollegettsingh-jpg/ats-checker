// Common English stopwords plus generic job-posting filler that would
// otherwise pollute keyword-match scoring.
export const STOPWORDS = new Set([
  "a", "an", "the", "and", "or", "but", "if", "then", "else", "for", "nor",
  "so", "yet", "of", "in", "on", "at", "by", "to", "from", "with", "without",
  "as", "is", "are", "was", "were", "be", "been", "being", "this", "that",
  "these", "those", "it", "its", "we", "you", "your", "our", "their", "they",
  "he", "she", "his", "her", "them", "i", "will", "shall", "can", "could",
  "should", "would", "may", "might", "must", "have", "has", "had", "do",
  "does", "did", "not", "no", "yes", "up", "down", "out", "over", "under",
  "again", "further", "once", "here", "there", "when", "where", "why", "how",
  "all", "any", "both", "each", "few", "more", "most", "other", "some",
  "such", "only", "own", "same", "than", "too", "very", "just", "about",
  "into", "through", "during", "before", "after", "above", "below", "between",
  "job", "role", "position", "candidate", "candidates", "applicant",
  "company", "team", "work", "working", "experience", "years", "year",
  "including", "etc", "strong", "excellent", "ability", "skills", "skill",
  "responsibilities", "requirements", "required", "preferred", "plus",
  "looking", "seeking", "join", "opportunity", "employer", "equal",
  "please", "apply", "us", "we're", "you'll", "we'll",
]);
