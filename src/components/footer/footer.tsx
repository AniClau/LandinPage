import { conditions, contactsInformation, medias, pages } from '../../common/constans';
import type { Media } from '../../types/types';
import { ContactItem } from './contact-item';
import { FooterListItem } from './footer-list-item';

export const Footer = () => {
  return (
    <footer className='pt-[260px] pb-[160] pb px-6'>
      <img className='mn-10' src="/images/logo.svg" alt="Logo" />


      <div className='xl:flex xl:gap-24'>
        <div className='flex flex-col gap-4 md:flex-row xl:gap-24'>
          <ContactItem styles='flex-1' {...contactsInformation[0]} />
          <div className='flex flex-col gap-4 flex-1 xl:flex-none'>
            {contactsInformation.slice(1,4).map((contact) => (
              <ContactItem key={contact.alt} {...contact} />
            ))}
          </div>
        </div>
        <div className='flex flex-col gp-8 mt-16 md:flex-row md:gab-24 xl:mt-0'>
          <ul>
            {
              pages.map((page: string) => (
                <FooterListItem key={page} text={page} />
              ))
            }
          </ul>
          <ul>
            {
              conditions.map((condition: string) => (
                <FooterListItem key={condition} text={condition} />
              ))
            }
          </ul>
          <div className='flex justify-center gap-4'>
            {medias.map((media : Media) => (
            <div
              key={media.text} className='text-white
                hover:text-Teal-200 cursor-pointer border
                rounded-full size-[30px] p-0.5'
            >
              {media.icon}
            </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}