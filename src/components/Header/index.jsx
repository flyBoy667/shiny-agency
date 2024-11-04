import { Link } from 'react-router-dom';
import styled from 'styled-components';

const StyledLink = styled(Link)`
    padding: 15px;
    color: #8186a0;
    text-decoration: none;
    font-size: 18px;
    ${(props) => 
        props.$isFullLink &&
        `
            background-color: #5843e4;
            color: white;
            border-radius: 5px;
            &:hover {
                background-color: #4230b8;
            }
        `}
`


function Header() {
    return (
        <nav>
            <StyledLink to="/"  $isFullLink >Acceuil</StyledLink>
            <StyledLink to="/survey/1">Questionnaire</StyledLink>
            <StyledLink to="/freelances">Freelances</StyledLink>
        </nav>
    );
}

export default Header;