

export default function DineCard({ResData}) {
    return (
        <div className="max-w-sm flex-none">
            <a target="_blank" href={ResData?.cta?.link}>
                <div className="relative">
                    <img
                        className="w-80 h-50 object-cover"
                        src={
                            "https://media-assets.swiggy.com/swiggy/image/upload/" +
                            ResData?.info?.mediaFiles[0]?.url
                        }
                    />
                    {/* gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                    {/* text content */}
                    <p className="absolute bottom-2 left-2 text-xl text-white z-10">
                        {ResData?.info?.name}
                    </p>
                    <p className="absolute bottom-2 right-2 text-xl text-white z-10">
                        {ResData?.info?.rating?.value}
                    </p>
                </div>
            </a>
        </div>
    )
}