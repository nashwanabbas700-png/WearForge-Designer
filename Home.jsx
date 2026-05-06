import { motion, AnimatePresence } from 'framer-motion';
import { useSnapshot } from 'valtio';
import state from '../store';
import CustomButton from '../components/CustomButton';

const Home = () => {
  const snap = useSnapshot(state);

  return (
    <AnimatePresence>
      {snap.intro && (
        <motion.section
          className="absolute z-10 p-8 flex flex-col justify-start items-start w-full h-full sm:p-20 pt-24 pb-8"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
          <motion.header
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <img
              src="./jerry_logo.svg"
              alt="JERRY logo"
              className="h-8 object-contain"
            />
          </motion.header>

          <motion.div
            className="flex-1 flex flex-col justify-center max-w-2xl gap-5"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h1 className="text-7xl xl:text-[10rem] font-black leading-none uppercase text-gray-900 tracking-tighter">
              LET&apos;S <br /> DO IT.
            </h1>
          </motion.div>

          <motion.div
            className="w-full flex-1 flex flex-col justify-start max-w-xl gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <p className="max-w-md font-normal text-gray-600 text-base leading-snug">
              Create your unique and exclusive shirt with our brand-new 3D
              customization tool.{' '}
              <strong>Unleash your imagination</strong> and define your own
              style.
            </p>
            <CustomButton
              type="filled"
              title="Customize It"
              handleClick={() => (state.intro = false)}
              customStyles="w-fit cursor-pointer"
            />
          </motion.div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};

export default Home;
