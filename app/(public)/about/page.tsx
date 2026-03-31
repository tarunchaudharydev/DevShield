import AboutTeam from "./_components/AboutTeam"
import AboutFeatures from "./_components/AboutFeatures"
import AboutMission from "./_components/AboutMission"
import AboutHero from "./_components/AboutHero"
import AboutCTA from "./_components/AboutCTA"
const page = () => {
  return (
    <div>
      <AboutHero/>
      <AboutMission/>
      <AboutFeatures/>
      <AboutTeam/>
      <AboutCTA/>
    </div>
  )
}

export default page