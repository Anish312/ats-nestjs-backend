import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ResumeModule } from './modules/resume/resume.module';
import { ResumeSectionModule } from './modules/resume-section/resume-section.module';
import { ContactInfoModule } from './modules/contact-info/contact-info.module';
import { GrammarModule } from './modules/grammar-service/grammar.module';
import { RepetitionModule } from './modules/repetition-service/repetition.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb+srv://anishgehlot25:admin@cluster0.ce5pwyx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',
      {
        dbName: 'casino',
      },
    ),
    ResumeModule,
    ResumeSectionModule,
    ContactInfoModule,
    GrammarModule,
    RepetitionModule
  ],
})
export class AppModule {}
