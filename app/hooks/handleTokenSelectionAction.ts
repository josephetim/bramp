import { router } from "expo-router";

type TokenActionHandlers = {
    onSelectToken: (token: object) => void;
    closeTokenModal: () => void;
    openTransferModal?: () => void;
    openNetworkModal?: () => void;
    handleTokenSelect?: (token: object) => void;
  };
  
  type TokenActionType = 'Deposit' | 'Transfer';
  type TokenCategory = 'fiat' | 'crypto';
  
  export const handleTokenSelectionAction = (
    token: object,
    type: TokenActionType,
    selected: TokenCategory,
    handlers: TokenActionHandlers
  ) => {
    const { onSelectToken, closeTokenModal, openTransferModal, openNetworkModal, handleTokenSelect } = handlers;
  
    onSelectToken(token);
    closeTokenModal();
  
    if (selected === 'fiat') {
      if (type === 'Deposit') {
        router.push("/components/DepositFiat")
      } else if (type === 'Transfer') {
        router.push("/components/TransferFiat")
      }
      
    } else if (selected === 'crypto') {
      if (type === 'Transfer') {
        openTransferModal?.();
      } else if (type === 'Deposit') {
        openNetworkModal?.();
      }
      else if (type == "swap") {
        console.log( token)   
        if (handleTokenSelect !== undefined )   {
          handleTokenSelect(token)
        }
      }
    }
  };
  