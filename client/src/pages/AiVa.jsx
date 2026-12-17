import AiVaHero from "../components/aiva/AiVaHero";
import AiVaWorks from "../components/aiva/AiVaWorks";
import AiVaRename from "../components/aiva/AiVaRename";
import AiVaBuiltFor from "../components/aiva/AiVaBuiltFor";

const AiVa = () => {
  return (
    <>
      <title>Meet AiVa | VihaRa</title>
      <meta
        name="description"
        content="AiVa is your intelligent travel companion for discovering Himachal Pradesh."
      />

      <AiVaHero />
      <AiVaWorks />
      <AiVaRename />
      <AiVaBuiltFor />
    </>
  );
};

export default AiVa;