import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSnapshot } from 'valtio';

import state from '../store';
import { EditorTabs, FilterTabs, DecalTypes, config } from '../config';
import CustomButton from '../components/CustomButton';
import ColorPicker from '../components/ColorPicker';
import FilePicker from '../components/FilePicker';
import AIPicker from '../components/AIPicker';
import Tab from '../components/Tab';

const Customizer = () => {
  const snap = useSnapshot(state);
  
  const [file, setFile] = useState('');
  const [prompt, setPrompt] = useState('');
  const [generatingImg, setGeneratingImg] = useState(false);

  const [activeEditorTab, setActiveEditorTab] = useState('');
  const [activeFilterTab, setActiveFilterTab] = useState({ logoShirt: true, stylishShirt: false });

  // Show the active tool panel
  const generateTabContent = () => {
    switch (activeEditorTab) {
      case 'colorpicker':
        return <ColorPicker />;
      case 'filepicker':
        return <FilePicker file={file} setFile={setFile} readFile={readFile} />;
      case 'aipicker':
        return (
          <AIPicker 
            prompt={prompt}
            setPrompt={setPrompt}
            generatingImg={generatingImg}
            handleSubmit={handleSubmit}
          />
        );
      default:
        return null;
    }
  };

  const handleSubmit = async (type) => {
    if (!prompt) return alert("Please enter a prompt");
    
    try {
      setGeneratingImg(true);

      const response = await fetch(config.backendUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });

      const data = await response.json();

      if (data.photo) {
        handleDecals(type, `data:image/png;base64,${data.photo}`);
      } else {
        alert(data.message || "Failed to generate image.");
      }

    } catch (error) {
      alert("Error generating image: " + error.message);
      console.error(error);
    } finally {
      setGeneratingImg(false);
      setActiveEditorTab('');
    }
  }

  const handleDecals = (type, result) => {
    const decalType = DecalTypes[type];
    state[decalType.stateProperty] = result;

    if (!activeFilterTab[decalType.filterTab]) {
      handleActiveFilterTab(decalType.filterTab);
    }
  };

  const handleActiveFilterTab = (tabName) => {
    switch (tabName) {
      case 'logoShirt':
        state.isLogoTexture = !activeFilterTab[tabName];
        break;
      case 'stylishShirt':
        state.isFullTexture = !activeFilterTab[tabName];
        break;
      default:
        state.isLogoTexture = true;
        state.isFullTexture = false;
    }
    setActiveFilterTab((prev) => ({ ...prev, [tabName]: !prev[tabName] }));
  };

  const readFile = (type) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      handleDecals(type, e.target.result);
      setActiveEditorTab('');
    };
    reader.readAsDataURL(file);
  };

  return (
    <AnimatePresence>
      {!snap.intro && (
        <>
          <motion.div
            key="custom"
            className="absolute top-0 left-0 z-10 h-full flex items-center"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <div className="glassmorphism rounded-r-2xl flex flex-col items-center gap-4 py-6 px-3 shadow-xl ml-0 relative">
              {EditorTabs.map((tab) => (
                <div key={tab.name} className="relative">
                  <Tab
                    tab={tab}
                    handleClick={() =>
                      setActiveEditorTab((prev) => (prev === tab.name ? '' : tab.name))
                    }
                    isActiveTab={activeEditorTab === tab.name}
                  />
                  {activeEditorTab === tab.name && generateTabContent()}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="absolute z-10 top-5 right-5"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <CustomButton
              type="filled"
              title="Go Back"
              handleClick={() => (state.intro = true)}
              customStyles="w-fit font-bold"
            />
          </motion.div>

          <motion.div
            className="absolute z-10 bottom-5 left-0 w-full flex justify-center items-center gap-5"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            {FilterTabs.map((tab) => (
              <Tab
                key={tab.name}
                tab={tab}
                isFilterTab
                isActiveTab={activeFilterTab[tab.name]}
                handleClick={() => handleActiveFilterTab(tab.name)}
              />
            ))}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Customizer;
