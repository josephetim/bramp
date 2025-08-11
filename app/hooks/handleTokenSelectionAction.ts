import { router } from "expo-router";

type TokenActionHandlers = {
    onSelectToken: (token: object) => void;
    closeTokenModal: () => void;
    openTransferModal: () => void;
    openNetworkModal: () => void;
    handleTokenSelect?: (token: object) => void;
    closeModalFlow?: () => void; 
  };
  
  type TokenActionType = 'Deposit' | 'Transfer';
  type TokenCategory = 'fiat' | 'crypto';
  
  export const handleTokenSelectionAction = (
    token: object,
    type: TokenActionType,
    selected: TokenCategory,
    handlers: TokenActionHandlers
  ) => {
    const { onSelectToken, closeTokenModal, openTransferModal, openNetworkModal, handleTokenSelect, closeModalFlow } = handlers;
  
    onSelectToken(token);

  
    if (selected === 'fiat') {
      if (type === 'Deposit') {
        router.push("/components/DepositFiat")
      } else if (type === 'Transfer') {
        router.push("/components/TransferFiat")
      }
      else if (type.includes("swap")) {
        console.log(token)   
        if (handleTokenSelect !== undefined )   {
          handleTokenSelect(token);

        }
      }
      
    } else if (selected === 'crypto') {
      if (type === 'Transfer') {
        openTransferModal();
      } else if (type === 'Deposit') {
        openNetworkModal();
      }
      else if (type.includes("swap")) {
        console.log( token)   
        if (handleTokenSelect !== undefined )   {
          handleTokenSelect(token)
        }
      }
    }
  };
  