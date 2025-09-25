import React, { useState, useEffect } from 'react';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalBody,
  ModalBackdrop
} from '@/components';
import { TERMS_AND_CONDITIONS_URL } from '@/config/api';

interface ModalTermDocumentProps {
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const ModalTermDocument: React.FC<ModalTermDocumentProps> = ({ showModal, setShowModal }) => {
  const [termDocument, setTermDocument] = useState<{ content: string; name: string } | null>(null);

  useEffect(() => {
    const fetchTermDocument = async () => {
      try {
        const response = await fetch(TERMS_AND_CONDITIONS_URL);
        const data = await response.json();
        setTermDocument(data.data);
      } catch (error) {
        console.error('Error fetching term document:', error);
      }
    };

    if (showModal) {
      fetchTermDocument();
    }
  }, [showModal]);

  return (
    <Modal onClose={() => setShowModal(false)} open={showModal} slots={{ backdrop: ModalBackdrop }}>
      <ModalContent>
        <ModalHeader>
          <ModalTitle className="text-center">{termDocument?.name || 'Terms & Conditions'}</ModalTitle>
        </ModalHeader>
        <ModalBody>
          {termDocument ? (
            <div dangerouslySetInnerHTML={{ __html: termDocument.content }} />
          ) : (
            <p>Loading...</p>
          )}
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default ModalTermDocument;
