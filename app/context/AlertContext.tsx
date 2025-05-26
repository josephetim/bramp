import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AlertBox from '../components/AlertBox';
// Define the alert data structure
interface AlertData {
  type: 'success' | 'error';
  title?: string;
  message: string;
  visible: boolean;
  timeout?: number;
}

// Define the context interface
interface AlertContextType {
  alert: AlertData | null;
  showAlert: (type: 'success' | 'error', message: string, title?: string, timeout?: number) => void;
  hideAlert: () => void;
}

// Create the context with a default value
const AlertContext = createContext<AlertContextType>({
  alert: null,
  showAlert: () => {},
  hideAlert: () => {},
});

// Define the provider props
interface AlertProviderProps {
  children: ReactNode;
  defaultTimeout?: number;
}

// Create the provider component
export const AlertProvider: React.FC<AlertProviderProps> = ({ 
  children, 
  defaultTimeout = 5000 // Default 5 seconds timeout
}) => {
  const [alert, setAlert] = useState<AlertData | null>(null);
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);

  // Clear any existing timeout when component unmounts
  useEffect(() => {
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [timeoutId]);

  const showAlert = (
    type: 'success' | 'error',
    message: string,
    title?: string,
    timeout?: number
  ) => {
    // Clear any existing timeout
    if (timeoutId) clearTimeout(timeoutId);

    // Set the alert
    setAlert({
      type,
      message,
      title,
      visible: true,
      timeout: timeout || defaultTimeout,
    });

    // Set a timeout to hide the alert
    const id:any = setTimeout(() => {
      hideAlert();
    }, timeout || defaultTimeout);
    
    setTimeoutId(id);
  };

  const hideAlert = () => {
    setAlert(null);
    if (timeoutId) {
      clearTimeout(timeoutId);
      setTimeoutId(null);
    }
  };

  return (
    <AlertContext.Provider value={{ alert, showAlert, hideAlert }}>
      {children}
      {alert && alert.visible && (
        <AlertBox
          type={alert.type}
          title={alert.title}
          message={alert.message}
        />
      )}
    </AlertContext.Provider>
  );
};

// Create a hook for using the alert context
export const useAlert = () => useContext(AlertContext);

export default AlertContext;