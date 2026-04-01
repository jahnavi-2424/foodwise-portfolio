const Toast = ({ message }) => {
  return (
    <div className="toast w-full max-w-xs rounded-2xl px-5 py-4 shadow-2xl">
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
};

export default Toast;
