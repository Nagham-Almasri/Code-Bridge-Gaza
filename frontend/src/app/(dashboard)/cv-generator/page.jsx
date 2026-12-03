import CVHero from "./_CVCom/CVHero/CVHero";
import CVDataInputs from "./_CVCom/CVDataInputs/CVDataInputs";

export default function CVGeneratorPage() {
  return (
    <div className="p-6">
      <div className="space-y-6">

        <CVHero />

    
        <CVDataInputs/>


      </div>
    </div>
  );
}
