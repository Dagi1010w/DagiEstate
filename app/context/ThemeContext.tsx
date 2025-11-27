import React, { createContext, useContext, useEffect, useState } from 'react';
import { Appearance, ColorSchemeName, useColorScheme } from 'react-native';
import { useStorageState } from '../hooks/useStorageState';

type ThemeType = 'light' | 'dark' | 'system';

interface ThemeContextProps {
    theme: ThemeType;
    currentTheme: 'light' | 'dark';
    setTheme: (theme: ThemeType) => void;
}

const  ThemeContext = createContext<ThemeContextProps>({
    theme: 'system',
    currentTheme: 'light',
    setTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const systemColorScheme = useColorScheme() as 'light' | 'dark';
    const [[, storageTheme], setStorageTheme] = useStorageState('theme');
    const [theme, setThemeState] = useState<ThemeType>('system');
    const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('dark');

    useEffect(() => {
        if(storageTheme) {
            setThemeState(storageTheme as ThemeType);
        }
    }, [storageTheme]);

    useEffect(() => {
        if (theme === 'system') {
            setCurrentTheme(systemColorScheme || 'dark');
        } else {
            setCurrentTheme(theme as 'light' | 'dark');
        }
    }, [theme, systemColorScheme]);

    useEffect(() => {
        const subscription = Appearance.addChangeListener(({ colorScheme }) => {
            if (theme === 'system') {
                setCurrentTheme(colorScheme as 'light' | 'dark' || 'dark');
            }
        });
        return () => subscription.remove();
    }, [theme]);
    const setTheme = (newTheme: ThemeType) => {
            setThemeState(newTheme);
            setStorageTheme(newTheme);
        };

    return (
        <ThemeContext.Provider value={{ theme, currentTheme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};