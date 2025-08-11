import * as FileSystem from 'expo-file-system';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

interface ReceiptData {
  transactionType: string;
  date: string;
  amount: string;
  status: string;
  transactionId: string;
  supportEmail?: string;
  // Dynamic fields based on transaction type
  networkProvider?: string;
  phoneNumber?: string;
  dataPlan?: string;
  userId?: string;
  provider?: string;
  meterNumber?: string;
  accountId?: string;
  name?: string;
  [key: string]: any; // Allow for additional dynamic fields
}

const getTransactionFields = (data: ReceiptData): string => {
  const fields: string[] = [];
  
  // Common fields that should always appear
  const commonFields = ['transactionType', 'date', 'amount', 'status', 'transactionId'];
  
  // Add all non-common fields that have values
  Object.keys(data).forEach(key => {
    if (!commonFields.includes(key) && 
        key !== 'supportEmail' && 
        data[key] && 
        data[key] !== '' && 
        data[key] !== null && 
        data[key] !== undefined) {
      
      // Format field name for display
      const displayName = key
        .replace(/([A-Z])/g, ' $1') // Add space before capital letters
        .replace(/^./, str => str.toUpperCase()); // Capitalize first letter
      
      fields.push(`<div class="row"><div class="label">${displayName}</div><div class="value">${data[key]}</div></div>`);
    }
  });
  
  return fields.join('');
};

export const generateReceiptPDF = async (data: ReceiptData) => {
  const {
    transactionType,
    date,
    amount,
    status,
    transactionId,
    supportEmail = 'support@bramp.io',
  } = data;

  const dynamicFields = getTransactionFields(data);

  const html = `
    <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            width: 595px;
            height: 842px;
            padding: 40px;
            box-sizing: border-box;
            color: #1F2937;
            margin: 0;
          }
          .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 40px;
          }
          .brand {
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .brand-icon {
            width: 24px;
            height: 24px;
            background: #3B82F6;
            border-radius: 4px;
            display: flex;
            justify-content: center;
            align-items: center;
          }
          .brand-inner {
            width: 20px;
            height: 16px;
            background: white;
          }
          .brand-text {
            font-size: 20px;
            color: #3B82F6;
            font-weight: 600;
          }
          .receipt-title {
            background: #3B82F6;
            color: white;
            font-size: 20px;
            font-weight: 600;
            padding: 15px 30px;
            border-radius: 8px;
          }
          .summary-section {
            background: #F8F8F8;
            padding: 30px;
            border-radius: 12px;
            text-align: center;
            margin-bottom: 30px;
          }
          .summary-type {
            font-size: 16px;
            color: #666;
            margin-bottom: 8px;
          }
          .summary-amount {
            font-size: 28px;
            font-weight: 600;
            color: #000;
            margin-bottom: 12px;
          }
          .summary-status {
            font-size: 14px;
            color: #0B8F44;
            font-weight: 500;
          }
          .details-section {
            margin-bottom: 40px;
          }
          .row {
            display: flex;
            border-bottom: 1px solid #e5e7eb;
            padding: 12px 0;
            font-size: 14px;
          }
          .row .label {
            flex: 1;
            color: #3B82F6;
            font-weight: 600;
          }
          .row .value {
            flex: 1;
            color: #1F2937;
            font-weight: 500;
          }
          .footer {
            margin-top: 40px;
            font-size: 12px;
            color: #4B5563;
            text-align: center;
            line-height: 1.5;
          }
          .email {
            color: #3B82F6;
          }
          .status-successful {
            color: #0B8F44;
          }
          .status-pending {
            color: #FFA500;
          }
          .status-failed {
            color: #FF0000;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="brand">
            <div class="brand-icon"><div class="brand-inner"></div></div>
            <div class="brand-text">bramp</div>
          </div>
          <div class="receipt-title">Transaction Receipt</div>
        </div>

        <div class="summary-section">
          <div class="summary-type">${transactionType}</div>
          <div class="summary-amount">${amount}</div>
          <div class="summary-status status-${status.toLowerCase()}">${status}</div>
        </div>

        <div class="details-section">
          <div class="row"><div class="label">Transaction Type</div><div class="value">${transactionType}</div></div>
          <div class="row"><div class="label">Date</div><div class="value">${date}</div></div>
          <div class="row"><div class="label">Amount</div><div class="value">${amount}</div></div>
          <div class="row"><div class="label">Status</div><div class="value">${status}</div></div>
          ${dynamicFields}
          <div class="row"><div class="label">Transaction ID</div><div class="value">${transactionId}</div></div>
        </div>

        <div class="footer">
          <p>If you have any questions or would like more information, contact support <span class="email">${supportEmail}</span></p>
          <p>Thanks for choosing Bramp.</p>
        </div>
      </body>
    </html>
  `;

  try {
    const { uri } = await Print.printToFileAsync({ 
      html,
      width: 595,
      height: 842,
      base64: false
    });

    // Create a more descriptive filename
    const filename = `bramp_receipt_${transactionId.slice(-8)}_${Date.now()}.pdf`;
    const pdfUri = `${FileSystem.documentDirectory}${filename}`;

    // Move the file to a permanent location
    await FileSystem.moveAsync({
      from: uri,
      to: pdfUri
    });

    console.log('PDF generated at:', pdfUri);
    
    // Share the PDF
    await Sharing.shareAsync(pdfUri, {
      mimeType: 'application/pdf',
      dialogTitle: 'Share Transaction Receipt'
    });

    // Optional: Clean up the file after sharing
    // setTimeout(() => {
    //   FileSystem.deleteAsync(pdfUri, { idempotent: true });
    // }, 5000);

    return pdfUri;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('Failed to generate PDF receipt');
  }
};