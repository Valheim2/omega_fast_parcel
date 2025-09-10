import Image from "next/image";

export default function Loader() {
    return (
        <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-gray-50 bg-opacity-75 z-50">
            <div className="loader">
                <Image src="/logo.png" alt="logo" width={138} height={22} className="w-full h-auto" />
            </div>
        </div>
    );
}
