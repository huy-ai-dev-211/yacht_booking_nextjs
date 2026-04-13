'use server'
import { InternalLink } from '#/ui/internal-link';
import { clerkClient, currentUser, auth } from "@clerk/nextjs";
import Image from 'next/image';
import Screenshot from '#/images/cbud-1-Screenshot-04-16-2024.png'
import Link from 'next/link';


export default async function Page() {
  const { userId } = auth();
  const currentUser_ = await currentUser();
  const user = userId ? await clerkClient.users.getUser(userId) : null;
  // console.log({ userId, currentUser_, user });
  // console.log(15, user?.privateMetadata);
  // console.log(JSON.stringify(user?.privateMetadata, null, 2));


  return (
    <div className="prose prose-sm prose-invert max-w-none">
      <h1 className="text-xl font-bold">Contractor Bud</h1>
      <div className="text-xl font-bold">
        <ul>
          <li>
            <h4>
              Contractor Bud is a app for managing contractors concerns. These concerns include
              scheduling, timecards, route management and time management.
              This easy to use app will make truck drivers and route managers working lives much easier.
              Built by @MonteLogic.
            </h4>
          </li>
          <li>
            <Link href="/main/schedule" >
              <Image src={Screenshot} alt="Contractor Bud" width="300" height="300" />
            </Link>
          </li>
        </ul>
      </div>
      <div className="flex gap-2">
        <InternalLink href="/main/" >
          View App
        </InternalLink>
      </div>
    </div>
  );
}
