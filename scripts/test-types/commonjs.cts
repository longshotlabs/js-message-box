import MessageBox from 'message-box'

const box = new MessageBox()
box.message({ name: 'email', type: 'required' }).toUpperCase()
