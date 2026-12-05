import Hero from './components/Hero'
import Experience from './components/Experience'
import ProjectGrid from './components/ProjectGrid'
import { projects_data } from './data/portfolio'
import Skills from './components/Skills'
import Education from './components/Education'
import Footer from './components/Footer'
import Spotlight from './components/ui/Spotlight'
import ScrollProgress from './components/ui/ScrollProgress'

const App = () => (
    <>
        <ScrollProgress />
        <Spotlight />
        <main className="relative z-10 mx-auto flex max-w-3xl flex-col gap-20 px-6 md:gap-24 md:px-8">
            <Hero />
            <Experience />
            <ProjectGrid title="Aplicaciones" projects={projects_data.apps} columns="sm:grid-cols-3" covers />
            <ProjectGrid title="Paquetes npm" projects={projects_data.tools} />
            <Skills />
            <Education />
            <Footer />
        </main>
    </>
)

export default App
