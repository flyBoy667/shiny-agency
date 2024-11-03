import { Outlet, Link } from 'react-router-dom';

function Survey() {
    return (
        <div>
            <h1>Questionnaire</h1>
            <Link to="client">Questionnaire pour clients</Link>
            <Link to="freelance">Questionnaire pour Freelance</Link>
            <Outlet />
        </div>
    );
}

export default Survey;