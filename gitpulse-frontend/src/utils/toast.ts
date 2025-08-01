import toast from 'react-hot-toast';

export const showSuccessToast = (message: string) => {
  toast.success(message, {
    duration: 3000,
    position: 'top-right',
    style: {
      background: '#4caf50',
      color: '#fff',
      fontWeight: 500,
    },
    iconTheme: {
      primary: '#fff',
      secondary: '#4caf50',
    },
  });
};

export const showErrorToast = (message: string, duration: number = 5000) => {
  toast.error(message, {
    duration,
    position: 'top-right',
    style: {
      background: '#f44336',
      color: '#fff',
      fontWeight: 500,
    },
    iconTheme: {
      primary: '#fff',
      secondary: '#f44336',
    },
  });
};
