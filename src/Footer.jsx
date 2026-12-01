import React from "react";

const styles = {
  footer: {
    backgroundColor: "#1f2937",
    color: "#f9fafb",
    padding: "24px 16px",
    marginTop: "auto",
    borderTop: "1px solid #374151",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: "16px",
  },
  copyright: {
    margin: 0,
    fontSize: "14px",
    color: "#9ca3af",
  },
  nav: {
    display: "flex",
    gap: "20px",
  },
  link: {
    color: "#e5e7eb",
    textDecoration: "none",
    fontSize: "14px",
  },
};

export default function Footer() {

  const teksts = {
      companyName : "SIA React Developers inc",
  }


  const year = new Date().getFullYear();


  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <p style={styles.copyright}>
          &copy; {year} {teksts.companyName}. Visas tiesības aizsargātas.
        </p>
      </div>
    </footer>
  );
}