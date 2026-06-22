const LoadingScreen = ({ message = "Loading your interview plan...", detail = "Analyzing your profile and role details" }) => {
    return (
        <main className='loading-screen' role='status' aria-live='polite'>
            <div className='loading-screen__content'>
                <div className='loading-spinner' aria-hidden='true'>
                    <span className='loading-spinner__ring' />
                    <span className='loading-spinner__core' />
                </div>

                <div className='loading-screen__copy'>
                    <p className='loading-screen__eyebrow'>CareerLens AI</p>
                    <h1>{message}</h1>
                    <p>{detail}</p>
                </div>

                <div className='loading-steps' aria-hidden='true'>
                    <span />
                    <span />
                    <span />
                </div>
            </div>
        </main>
    )
}

export default LoadingScreen
