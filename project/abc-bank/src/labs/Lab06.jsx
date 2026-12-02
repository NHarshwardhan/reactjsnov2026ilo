import { createContext, useContext, useState } from 'react';

const texts = {
    en: { hello: 'Hello, welcome back!' },
    hi: { hello: 'नमस्ते, फि र से स्वा गत है!' },
};

// create a context
const LangContext = createContext(null)


const LanguageSwitcher = () => {
    const {lang,setLang} = useContext(LangContext)
    
    return(
     <select value={lang} onChange={(e) =>setLang(e.target.value)}>
        <option value="en">English</option>
        <option value="hi">हि न्दी </option>
    </select>
    )
};  


const Sidebar = () => <LanguageSwitcher />;

const Greeting = ()=>{
     const {lang} = useContext(LangContext)
     return <h2>{texts[lang].hello}</h2>
}

const Content = ()=><Greeting/>


const Layout = () => ( 
    <div>
        <Sidebar  />
        <Content />
    </div>
);


export default function Lab06() {
    const [lang, setLang] = useState('en');

    return (
          <LangContext.Provider value={{lang, setLang}}> 
             <Layout/>
          </LangContext.Provider>

    )

}
