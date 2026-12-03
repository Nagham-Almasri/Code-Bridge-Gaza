import CVHero from "./_CVCom/CVHero/CVHero";
import Skills from "./_CVCom/Skills/Skills";
import GenerateCVButton from "./_CVCom/GenerateCVButton/GenerateCVButton";
import CVDataInputs from "./_CVCom/CVDataInputs/CVDataInputs";

export default function CVGeneratorPage() {
  return (
    <div className="p-6">
      <div className="space-y-6">

        <CVHero />
{/* 
        <PersonalInformation /> */}
{/* 
        <WorkExperience />

        <Education /> */}
        <CVDataInputs/>
{/* 
        <Skills /> */}

        {/* <GenerateCVButton /> */}

      </div>
    </div>
  );
}
