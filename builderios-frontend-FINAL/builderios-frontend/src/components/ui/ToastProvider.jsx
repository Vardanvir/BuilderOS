import { Toaster } from 'react-hot-toast';

const ToastProvider = () => (
  <Toaster
    position="bottom-right"
    gutter={10}
    toastOptions={{
      duration: 3500,
      style: {
        background: '#141424',
        border: '1px solid #252540',
        color: '#e2e8f0',
        fontSize: '13px',
        fontFamily: 'Inter, system-ui, sans-serif',
        borderRadius: '10px',
        padding: '12px 16px',
        maxWidth: '360px',
      },
      success: {
        iconTheme: { primary: '#00e87a', secondary: '#141424' },
      },
      error: {
        iconTheme: { primary: '#ff4757', secondary: '#141424' },
        duration: 5000,
      },
    }}
  />
);

export default ToastProvider;
