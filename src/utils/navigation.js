export const scrollToSection = (event, sectionId) => {
  event.preventDefault();
  window.history.replaceState({}, "", "/abdullah");
  document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
};
