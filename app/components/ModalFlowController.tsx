// components/ModalFlowController.tsx
import { handleTokenSelectionAction } from '@/app/hooks/handleTokenSelectionAction';
import React, { useState } from 'react';
import SelectNetwork from './SelectNetwork';
import SelectToken from './SelectToken';
import TransferMethodCard from './TransferMethod';

type ModalFlowProps = {
  actionType: string;
  visible: boolean;
  onClose: () => void;
  handleTokenSelect: (token: object) => void;
};

const ModalFlowController = ({ actionType, visible, onClose, handleTokenSelect }: ModalFlowProps) => {
  const [selectedToken, setSelectedToken] = useState<object | null>(null);
  const [isTokenModalVisible, setIsTokenModalVisible] = useState(visible);
  const [isNetworkModalVisible, setIsNetworkModalVisible] = useState(false);
  const [isTransferModalVisible, setIsTransferModalVisible] = useState(false);

  const handleTokenPress = (token: object, type: any, selected: any) => {
    handleTokenSelectionAction(token, type, selected, {
      onSelectToken: setSelectedToken,
      handleTokenSelect: handleTokenSelect,
      closeTokenModal: () => setIsTokenModalVisible(false),
      openTransferModal: () => setIsTransferModalVisible(true),
      openNetworkModal: () => setIsNetworkModalVisible(true),
    });

  };

 

  return (
    <>
      <SelectToken
        type={actionType}
        onPress={handleTokenPress}
        toggleModalOff={() => {
          setIsTokenModalVisible(false);
          onClose();
        }}
        isVisible={isTokenModalVisible}
      />
      <SelectNetwork
        token= {selectedToken}
        isVisibleProps={isNetworkModalVisible}
        handleCloseModal={() => setIsNetworkModalVisible(false)}
      />
      <TransferMethodCard
        isModalVisible={isTransferModalVisible}
        handleModalClose={() => setIsTransferModalVisible(false)}
      />
    </>
  );
};

export default ModalFlowController;
