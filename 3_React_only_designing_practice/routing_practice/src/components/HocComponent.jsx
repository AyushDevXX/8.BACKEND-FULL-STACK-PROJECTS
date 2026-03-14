import React from 'react'

const HocComponent = (WrappedComponent) => {
    return function EnhancedComponent(props){
        return (
            <div>
                <div>ye hai upper div</div>
                <WrappedComponent {...props}/>
                <div>ye hai neeche ka div</div>
            </div>
        )
    }
}

export default HocComponent
