import Welcome from "#components/Welcome";
import Dock from "#components/Dock";
import {Navbar} from "#components/index.js";

const App = () => {
    return (
        <main>
            <Welcome />
            <Dock />
            <Navbar />
        </main>
    );
};

export default App;
