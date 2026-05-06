import CustomButton from './CustomButton';

const FilePicker = ({ file, setFile, readFile }) => {
  return (
    <div className="filepicker-container absolute left-full ml-3 bottom-0 flex flex-col gap-3 p-3 rounded-lg glassmorphism min-w-[200px]">
      <div className="flex flex-col gap-1">
        <p className="text-xs font-semibold text-gray-600">Upload File</p>
        <input
          id="file-upload"
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
          className="block w-full text-xs text-gray-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-medium file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100 cursor-pointer"
        />
      </div>

      <p className="text-xs text-gray-500 text-center">
        {file === '' ? 'No file selected' : file.name}
      </p>

      <div className="flex flex-wrap gap-2">
        <CustomButton
          type="outline"
          title="Logo"
          handleClick={() => readFile('logo')}
          customStyles="text-xs"
        />
        <CustomButton
          type="filled"
          title="Full"
          handleClick={() => readFile('full')}
          customStyles="text-xs"
        />
      </div>
    </div>
  );
};

export default FilePicker;
