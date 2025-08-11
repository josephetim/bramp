// components/ModalFlowController.tsx
import { handleTokenSelectionAction } from '@/app/hooks/handleTokenSelectionAction';
import React, { useEffect, useState } from 'react';
import SelectNetwork from './SelectNetwork';
import SelectToken from './SelectToken';
import TransferMethodCard from './TransferMethod';

type ModalFlowProps = {
  actionType: string;
  visible: boolean;
  onClose: () => void;
  handleTokenSelect?: (token: object) => void;
  initialToken?: object | null;
  isAssetFlow?: boolean;
  closeModalFlow?: () => void; // Optional prop for closing the modal flow
};

const ModalFlowController = ({
  actionType,
  visible,
  onClose,
  handleTokenSelect,
  initialToken = null,
  isAssetFlow = false,
  closeModalFlow = () => {},
}: ModalFlowProps) => {
  const [selectedToken, setSelectedToken] = useState<object | null>(initialToken);
  const [isTokenModalVisible, setIsTokenModalVisible] = useState(!isAssetFlow && visible);
  const [isNetworkModalVisible, setIsNetworkModalVisible] = useState(false);
  const [isTransferModalVisible, setIsTransferModalVisible] = useState(false);

  useEffect(() => {
    if (isAssetFlow && initialToken) {
      handleTokenSelectionAction(initialToken, actionType, 'crypto', {
        onSelectToken: setSelectedToken,
        closeTokenModal: () => setIsTokenModalVisible(false),
        openTransferModal: () => setIsTransferModalVisible(true),
        openNetworkModal: () => setIsNetworkModalVisible(true),
        handleTokenSelect,
        
        closeModalFlow
      });
    }
  }, [initialToken, actionType, isAssetFlow]);

  return (
    <>
      {!isAssetFlow && (
        <SelectToken
          type={actionType}
          onPress={(token, type, selected) =>
            handleTokenSelectionAction(token, type, selected, {
              onSelectToken: setSelectedToken,
              handleTokenSelect,
              closeTokenModal: () => setIsTokenModalVisible(false),
              openTransferModal: () => setIsTransferModalVisible(true),
              openNetworkModal: () => setIsNetworkModalVisible(true),
            })
          }
          toggleModalOff={() => {
            setIsTokenModalVisible(false);
            onClose();
          }}
          isVisible={isTokenModalVisible}
        />
      )}

      <SelectNetwork
        token={isAssetFlow ? initialToken : selectedToken}
        isVisibleProps={isNetworkModalVisible}
        isAssetFlow={isAssetFlow}
        handleCloseModal={isAssetFlow ? onClose : () => setIsNetworkModalVisible(false)}
      />

      <TransferMethodCard
        token={selectedToken}
        isModalVisible={isTransferModalVisible}
        handleModalClose={() => setIsTransferModalVisible(false)}
      />
    </>
  );
};

export default ModalFlowController;
