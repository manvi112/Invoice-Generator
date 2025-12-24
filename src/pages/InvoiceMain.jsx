import { useState } from 'react';
import dayjs from 'dayjs';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";


const initialFormState = {
  logo: '',

  companyName: '',
  companyAddress: '',
  companyCity: '',
  companyPhone: '',
  companyEmail: '',

  bankName: '',
  accountHolder: '',
  accountNo: '',
  code: '',


  customerName: '',
  customerAddress: '',
  customerCity: '',
  customerPhone: '',
  customerEmail: '',


  dueDate: '',
  selectCurrency: '',
  tax: '',

  items: [
    {
      description: '',
      unitPrice: '',
      qty: '',
      amount: ''
    }
  ],

  comment: ''
};


export function InvoiceMain() {
  const [formData, setFormData] = useState(initialFormState);


  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };


  const handleItemChange = (index, event) => {
    const { name, value } = event.target;

    setFormData(prevState => {
      const newItems = prevState.items.map((item, i) => {
        if (i !== index) return item;

        const updatedItem = { ...item, [name]: value };

        const unitPrice = parseFloat(updatedItem.unitPrice) || 0;
        const qty = parseInt(updatedItem.qty, 10) || 0;

        updatedItem.amount = Math.round(unitPrice * qty * 100) / 100;

        return updatedItem;
      });

      return { ...prevState, items: newItems };
    });
  };

  const handleAddItem = () => {
    setFormData(prevState => ({
      ...prevState,
      items: [
        ...prevState.items,
        { id: Date.now(), description: '', unitPrice: '', qty: 1, amount: 0 }
      ]
    }));
  };

  const subTotal = formData.items.reduce((acc, item) => acc + (Number(item.amount) || 0), 0);
  const tax = parseFloat(((formData.tax / 100) * subTotal).toFixed(2));
  const total = parseFloat(((tax + subTotal)).toFixed(2));


  const handleDownload = async () => {
  const invoice = document.querySelector(".invoice-preview");

  if (!invoice) {
    alert("No invoice found to download!");
    return;
  }

  
  await new Promise(resolve => setTimeout(resolve, 500));

  const canvas = await html2canvas(invoice, {
    scale: 2,
    useCORS: true,
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * pageWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  const fileName = formData.companyName
    ? `${formData.companyName.trim().replace(/\s+/g, "_")}.pdf`
    : "invoice.pdf";

  pdf.save(fileName);
};

  const invoiceNumber = Date.now();




  return (
    <>
      <h1 className="welcome-message">Create Your Invoice</h1>
      <div className="main-container">
        <section className="form container">
          <div className="form-header">
            <h3><b>Form</b></h3>
          </div>

          <div className="form-section">
            <h4>Company Logo</h4>
            <div className="form-group">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setFormData(prev => ({ ...prev, logo: reader.result }));
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
            </div>
          </div>


          <div className="form-section">
            <h4>Company Details</h4>
            <div className="form-grid">
              <div className="form-group">
                <label className="label-font" htmlFor="companyName">Company Name</label>
                <input className="input-font" type="text" placeholder="Your Company Name" name="companyName" value={formData.companyName} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="label-font" htmlFor="companyAddress">Company Address</label>
                <input className="input-font" type="text" placeholder="Your Company Address" name="companyAddress" value={formData.companyAddress} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="label-font" htmlFor="companyCity">City - Pincode</label>
                <input className="input-font" type="text" placeholder="City - pincode" name="companyCity" value={formData.companyCity} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="label-font" htmlFor="companyPhone">Phone</label>
                <input className="input-font" type="tel" placeholder="(+91) 1234567890" name="companyPhone" value={formData.companyPhone} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="label-font" htmlFor="companyEmail">Email</label>
                <input className="input-font" type="email" placeholder="abc@gmail.com" name="companyEmail" value={formData.companyEmail} onChange={handleChange} />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h4>Company Bank Details</h4>
            <div className="form-grid">
              <div className="form-group">
                <label className="label-font" htmlFor="bankName">Bank Name</label>
                <input className="input-font" type="text" placeholder="Bank Name" name="bankName" value={formData.bankName} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="label-font" htmlFor="accountHolder">Account Holder</label>
                <input className="input-font" type="text" placeholder="Enter Account Holder Name" name="accountHolder" value={formData.accountHolder} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="label-font" htmlFor="accountNo">Account number</label>
                <input className="input-font" type="text" placeholder="1234567890" name="accountNo" value={formData.accountNo} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="label-font" htmlFor="code">IFSC/SWIFT Code</label>
                <input className="input-font" type="text" placeholder="ABC3456" name="code" value={formData.code} onChange={handleChange} />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h4>Customer Details</h4>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="customerName">Company Name</label>
                <input className="input-font" type="text" placeholder="Customer Name" name="customerName" value={formData.customerName} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="customerAddress">Customer Address</label>
                <input className="input-font" type="text" placeholder="Customer Address" name="customerAddress" value={formData.customerAddress} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="customerCity">City</label>
                <input className="input-font" type="text" placeholder="City - pincode" name="customerCity" value={formData.customerCity} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="customerPhone">Phone</label>
                <input className="input-font" type="tel" placeholder="(+91) 1234567890" name="customerPhone" value={formData.customerPhone} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="customerEmail">Email</label>
                <input className="input-font" type="email" placeholder="abc@gmail.com" name="customerEmail" value={formData.customerEmail} onChange={handleChange} />
              </div>
            </div>
          </div>


          <div className="form-section">
            <h4>Other Details</h4>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="dueDate">Due Date</label>
                <input className="input-font" type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="selectCurrency">Currency</label>
                <select className="input-font" name="selectCurrency" value={formData.selectCurrency} onChange={handleChange}>
                  <option value="$">USD ($)</option>
                  <option value="₹">IND (&#8377;)</option>
                  <option value="€">EUR (&euro;)</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="tax">Tax (%)</label>
                <input className="input-font" type="number" name="tax" min="0" step="0.01" value={formData.tax} onChange={handleChange} />
              </div>
            </div>
          </div>


          <div className="form-section">
            <h4>Items</h4>
            <div className="table-container">
              <table>
                <thead className="item-table">
                  <tr>
                    <th>Description</th>
                    <th>Unit Price</th>
                    <th>Qty</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {formData.items.map((item, index) => (
                    <tr key={index}>
                      <td><input type="text" className="description" name="description" placeholder="Enter item or service" value={item.description} onChange={(e) => handleItemChange(index, e)} /></td>
                      <td><input type="number" className="unitPrice" name="unitPrice" placeholder="0.00" min="0.00" value={item.unitPrice} onChange={(e) => handleItemChange(index, e)} /></td>
                      <td><input type="number" className="qty" name="qty" min="1" value={item.qty} onChange={(e) => handleItemChange(index, e)} /></td>
                      <td><input type="text" className="amount" name="amount" value={item.updatedItem} disabled /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button className="addItemButton" type="button" onClick={handleAddItem}>
              Add Item
            </button>
          </div>

          <div className="form-section">
            <h4>Comment</h4>
            <div className="form-group comment-area">
              <textarea className="comment" rows="3" placeholder="Add a comment here!"
                name="comment" value={formData.comment} onChange={handleChange} ></textarea>
            </div>
          </div>

        </section>



        <section className="preview-container">
          <div className="section-header">
            <h3><b>Preview</b></h3>
          </div>
          <div className="invoice-preview">
            <div className="logo-section">
              <div className="logo">
                <img
                  src={formData.logo /*|| "images/starbucks_logo.png"*/}
                  // alt="LOGO"
                  style={{ maxHeight: "80px" }}
                />

              </div>
              <div className="invoice-details">
                <div className="invoice-field">
                  Invoice
                  #{invoiceNumber}
                </div>
                <div className="invoice-field">
                  {dayjs().format('YYYY-MM-DD')}
                </div>
              </div>
            </div>

            <div className="company-section">
              <div className="company-details">
                <div>{formData.companyName || 'Company name'}</div>
                <div>{formData.companyAddress || 'Building/Street'}</div>
                <div>{formData.companyCity || 'City-Pincode'}</div>
                <div>{formData.companyPhone || 'Company Phone'}</div>
                <div>{formData.companyEmail || 'Company Email'}</div>
              </div>
              <div className="company-bank-details">
                <div>{formData.bankName || 'Bank Name'}</div>
                <div>{formData.accountHolder || 'Account Holder Name'}</div>
                <div>{formData.accountNo || 'Account No'}</div>
                <div>{formData.code || 'IFSC/SWIFT'}</div>
              </div>
            </div>


            <div className="client-section">
              <h4 className="client">ISSUED TO:</h4>
              <div>{formData.customerName || 'Client Name'}</div>
              <div>{formData.customerAddress || 'Building/Street'}</div>
              <div>{formData.customerCity || 'City-Pincode'}</div>
              <div>{formData.customerPhone || 'Phone'}</div>
              <div>{formData.customerEmail || 'Email'}</div>
            </div>

            <div className="payment-details">
              <div>Payment: {<span>
                <span>{formData.selectCurrency || "$"}</span>
                <span>{total || '00.00'}</span>
              </span>}</div>
              <div>Due Date: {formData.dueDate || 'DD/MM/YYYY'}</div>
            </div>

            <div className="items-section">
              <h4>Items</h4>
              <table className="table-style">
                <thead>
                  <tr>
                    <td>Description</td>
                    <td>Unit Price</td>
                    <td>Qty</td>
                    <td>Amount</td>
                  </tr>
                </thead>
                <tbody>
                  {formData.items.map((item, index) => (
                    <tr key={index}>
                      <td>{item.description}</td>
                      <td>{parseFloat(item.unitPrice).toFixed(2)}</td>
                      <td>{item.qty}</td>
                      <td>{item.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bill-section">
              <div className="final-bill">
                <span>Sub-Total:</span>
                <span>
                  <span>{formData.selectCurrency || "$"}</span>
                  <span>{subTotal}</span>
                </span>
              </div>
              <div className="final-bill">
                <span>Tax:</span>
                <span>
                  <span>{formData.selectCurrency || "$"}</span>
                  <span>{tax || '00.00'}</span>
                </span>
              </div>
              <div className="final-bill total-bill">
                <span>Total:</span>
                <span>
                  <span>{formData.selectCurrency || "$"}</span>
                  <span>{total || '00.00'}</span>
                </span>
              </div>
            </div>

            <div className="comment-footer">
              <h4>Comment:</h4>
              <div className="comment">{formData.comment}</div>
            </div>

          </div>
        </section>
      </div>
      <div className="download-section">
        <button className="download-btn" onClick={handleDownload}>
          Download PDF
        </button>

      </div>
    </>
  );
}