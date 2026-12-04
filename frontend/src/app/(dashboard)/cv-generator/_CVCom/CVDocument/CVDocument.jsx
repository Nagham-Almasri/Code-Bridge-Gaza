
import {
  Document,
  Page,
  View,
  Text,
  StyleSheet,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    paddingTop: 55,
    paddingBottom: 55,
    paddingHorizontal: 55,
    fontFamily: "Helvetica",
    fontSize: 10,
    color: "#111111",
    backgroundColor: "#FFFFFF",
  },

  header: {
    marginBottom: 24,
  },

  name: {
    fontSize: 26,
    fontFamily: "Helvetica-Bold",
    marginBottom: 5
  },

  jobTitle: {
    fontSize: 11,
    marginBottom: 7,
  },

  contact: {
    fontSize: 9,
    color: "#333333",
  },

  section: {
    marginBottom: 19,
  },

  sectionTitle: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    borderBottomWidth: 1,
    borderBottomColor: "#222222",
    paddingBottom: 5,
    marginBottom: 10,
  },

  paragraph: {
    fontSize: 9.5,
    lineHeight: 1.6,
  },

  entry: {
    marginBottom: 12,
  },

  entryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 3,
  },

  entryTitle: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    flex: 1,
  },

  entryDate: {
    fontSize: 9,
    marginLeft: 10,
  },

  subtitle: {
    fontSize: 9,
    marginTop: 2,
  },

  bulletList: {
    marginTop: 5,
    paddingLeft: 13,
  },

  bullet: {
    fontSize: 9,
    lineHeight: 1.5,
    marginBottom: 3,
  },

  skills: {
    fontSize: 9.5,
    lineHeight: 1.7,
  },
});

function Section({ title, children }) {
  return (
    <View style={styles.section} wrap={false}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function formatDate(date) {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.getFullYear().toString();
}

export default function CVDocument({ cvData }) {
    const capitalizeWords = (value = "") =>
          value
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
  if (!cvData) return null;

  const {
    fullName,
    title,
    email,
    phone,
    location,
    summary,
    experience = [],
    education = [],
    skills = [],
    languages = [],
  } = cvData;

  const contactInfo = [
    location,
    phone,
    email,
  ].filter(Boolean);

  return (
    <Document
      title={`${fullName || "CV"} - Resume`}
      author={fullName || ""}
      subject="Professional Resume"
    >
      <Page size="A4" style={styles.page}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>
            {capitalizeWords(fullName)}
          </Text>

          {title ? (
            <Text style={styles.jobTitle}>
           {capitalizeWords(title)}
            </Text>
          ) : null}

          {contactInfo.length > 0 ? (
            <Text style={styles.contact}>
              {contactInfo.join("  |  ")}
            </Text>
          ) : null}
        </View>

        {/* Professional Summary */}
        {summary ? (
          <Section title="Professional Summary">
            <Text style={styles.paragraph}>
              {summary}
            </Text>
          </Section>
        ) : null}

        {/* Experience */}
        {experience.length > 0 ? (
          <Section title="Experience">
            {experience.map((item, index) => (
              <View key={index} style={styles.entry}>
                <View style={styles.entryHeader}>
                  <Text style={styles.entryTitle}>
                     {[item.company, item.jobTitle]
    .filter(Boolean)
    .map(capitalizeWords)
    .join(" | ")}
                  </Text>

                  {item.duration ? (
                    <Text style={styles.entryDate}>
                      {item.duration}
                    </Text>
                  ) : null}
                </View>

                {item.location ? (
                  <Text style={styles.subtitle}>
                    {item.location}
                  </Text>
                ) : null}

                {item.description?.length > 0 ? (
                  <View style={styles.bulletList}>
                    {item.description.map((point, i) => (
                      <Text key={i} style={styles.bullet}>
                        • {point}
                      </Text>
                    ))}
                  </View>
                ) : null}
              </View>
            ))}
          </Section>
        ) : null}

        {/* Education */}
        {education.length > 0 ? (
          <Section title="Education">
            {education.map((item, index) => (
              <View key={index} style={styles.entry}>
                <View style={styles.entryHeader}>
                  <Text style={styles.entryTitle}>
 {capitalizeWords(item.university)}                  </Text>

                  <Text style={styles.entryDate}>
                    {[item.startDate, item.endDate]
                      .filter(Boolean)
                      .join(" – ")}
                  </Text>
                </View>

                {item.degree ? (
                  <Text style={styles.subtitle}>
                    {capitalizeWords(item.degree)}
                  </Text>
                ) : null}

                {item.gpa ? (
                  <Text style={styles.subtitle}>
                    GPA: {item.gpa}
                  </Text>
                ) : null}
              </View>
            ))}
          </Section>
        ) : null}

        {/* Skills */}
        {skills.length > 0 ? (
          <Section title="Skills">
            <Text style={styles.skills}>
             {skills.map(capitalizeWords).join("  •  ")}
            </Text>
          </Section>
        ) : null}

        {/* Languages */}
        {languages.length > 0 ? (
          <Section title="Languages">
            {languages.map((item, index) => (
              <Text key={index} style={styles.bullet}>
                • {item.language} — {item.proficiency}
              </Text>
            ))}
          </Section>
        ) : null}

      </Page>
    </Document>
  );
}
