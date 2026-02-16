const container = React.createElement('section', {className: 'container', id:'container'},[
React.createElement('div',{style:{border: '3px double white',
                                  width:'520px',
                                  height:'300px',
                                  borderRadius:'5px',
                                  marginLeft:'520px',
                                  marginTop:'120px'
}},[
    React.createElement('form',{},[
        React.createElement('label',{style:{
                    color:'blanchedalmond',
                    fontSize:'20px',
                    marginLeft:'20px',
                    
        }
                  
        },'UserName:'),
        
        React.createElement('input',{style:{
            width:'300px',
            height:'30px',
            backgroundColor:'transparent',
            marginTop:'60px',
            borderColor:'blanchedalmond',
            borderStyle:'solid',
            marginLeft:'70px',
            
                }
          

        },),
        React.createElement('br',{},),
        React.createElement('lable',{style:{
                    color:'blanchedalmond',
                    fontSize:'20px',
                    marginLeft:'20px'
        }},'Password:'),
        
        React.createElement('input',{style:{
            width:'300px',
            height:'30px',
            backgroundColor:'transparent',
            marginTop:'30px',
            borderColor:'blanchedalmond',
            borderStyle:'solid',
            marginLeft:'80px'
                }
},),
        React.createElement('br',{},),
        React.createElement('button',{
            style:{
                marginLeft:'210px',
                marginTop:'70px',
                backgroundColor:'blanchedalmond',
                color:'#0047AB',
                borderColor:'#6495ED',
                width:'90px',
                height:'30px',
                fontSize:'20px'
                
            }
        },'LogIn')

    ]),

     ]),


 ]
)
const root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(container);
