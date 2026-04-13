import {
    ClerkLoading,
    OrganizationList,
    OrganizationSwitcher,
} from "@clerk/nextjs"

const SettingsComponent: React.FC = () => {
    // Component logic here

    return (
        <div>
            <ClerkLoading>Loading ...</ClerkLoading>
            Create or join an organization:
            <div className="bg-white">
                <OrganizationSwitcher />
            </div>
        </div>
    );
};

export default SettingsComponent;




