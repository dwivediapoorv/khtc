// Keep links to the old static URLs working.
export default {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:page.html", destination: "/:page", permanent: true },
    ];
  },
  turbopack: { root: import.meta.dirname },
};
