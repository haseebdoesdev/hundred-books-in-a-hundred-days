import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }) => {
    const [currentPhase, setCurrentPhase] = useState(1);

    useEffect(() => {
        // Apply phase theme to document
        document.documentElement.setAttribute('data-phase', currentPhase);
    }, [currentPhase]);

    const changePhase = (phase) => {
        if (phase >= 1 && phase <= 5) {
            setCurrentPhase(phase);
        }
    };

    return (
        <ThemeContext.Provider value={{ currentPhase, changePhase }}>
            {children}
        </ThemeContext.Provider>
    );
};
