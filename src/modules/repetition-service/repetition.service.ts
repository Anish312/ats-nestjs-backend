import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class RepetitionService {
private stopWords = new Set([
  // Articles
  'a','an','the',

  // Pronouns
  'i','me','my','myself','we','our','ours','ourselves',
  'you','your','yours','yourself','yourselves',
  'he','him','his','himself',
  'she','her','hers','herself',
  'it','its','itself',
  'they','them','their','theirs','themselves',

  // Demonstratives
  'this','that','these','those',

  // Auxiliary verbs
  'am','is','are','was','were','be','been','being',
  'have','has','had','having','do','does','did','doing',

  // Modals
  'can','could','shall','should','will','would','may','might','must',

  // Common verbs (resume filler)
  'get','got','gets','make','made','making','use','used','using',
  'work','worked','working','help','helped','helping',
  'support','supported','supporting','build','built','building',
  'design','designed','designing','develop','developed','developing',

  // Prepositions
  'in','on','at','by','for','with','about','against','between','into',
  'through','during','before','after','above','below','to','from','up',
  'down','out','off','over','under','again','further','then','once','of',

  // Conjunctions
  'and','or','but','nor','so','yet','although','because','since','unless','while','whereas',

  // Adverbs / misc
  'very','too','just','only','also','not','no','nor',
  'don’t','doesn’t','didn’t','isn’t','aren’t','wasn’t','weren’t',
  'won’t','wouldn’t','can’t','cannot','couldn’t','shouldn’t','mustn’t',
  'mightn’t','needn’t','always','never','often','sometimes','usually',

  // WH-words
  'what','which','who','whom','whose','when','where','why','how',

  // Resume fluff words
  'responsible','responsibilities','experience','experienced','knowledge',
  'proficient','skilled','expert','ability','capability',
  'strong','excellent','good','great','best','better','effective',
  'motivated','driven','passionate','dynamic','dedicated',

  // Misc
  'all','any','both','each','few','more','most','other','some','such',
  'than','too','very','s','t','can','will','just','don','should','now',
  'skilled','cross','applications','full','team','teams','user','apis',
  'developers','development','stack'
]);

private skills = new Set([
  // --- Programming Languages ---
  'c','c++','c#','java','javascript','typescript','python','ruby','php',
  'perl','go','golang','rust','swift','kotlin','r','scala','matlab',
  'objectivec','objective-c','objective-c++','fortran','cobol','pascal',
  'haskell','erlang','elixir','clojure','dart','lua','groovy','f#',
  'vb','vb.net','assembly','solidity','vhdl','verilog',"graphql",

  // --- Web Technologies ---
  'html','html5','css','css3','sass','less','bootstrap','tailwind',
  'jquery','xml','json','yaml','markdown','handlebars','pug','mustache',

  // --- Frameworks / Libraries ---
  'react','reactjs','react.js','redux','next','nextjs','next.js',
  'angular','angularjs','angular.js','vue','vuejs','vue.js','svelte',
  'ember','backbone','knockout','alpinejs',
  'nestjs','express','fastify','koa','hapi','adonis','sails','loopback',
  'spring','springboot','spring-boot','micronaut','quarkus',
  'django','flask','fastapi','tornado','bottle','pyramid','web2py',
  'rails','sinatra','laravel','symfony','zend','cakephp','codeigniter',
  'dotnet','.net','asp.net','aspnet','blazor','wpf','winforms',
  'struts','hibernate','playframework','grails','meteor',
  'electron','capacitor','cordova','ionic','ember',

  // --- Databases ---
  'mysql','postgres','postgresql','sqlite','oracle','sqlserver',
  'mongodb','dynamodb','cassandra','couchdb','redis','neo4j','arangodb',
  'elasticsearch','solr','mariadb','firestore','firebase','supabase',
  'snowflake','redshift','bigquery','databricks','hbase','influxdb',
  'timescaledb','clickhouse','duckdb','teradata','db2','informix',
  'cosmosdb','orientdb','tidb','cockroachdb',

  // --- Cloud Platforms ---
  'aws','azure','gcp','googlecloud','google-cloud','cloud',
  'heroku','netlify','vercel','digitalocean','linode','ibmcloud','openstack',
  'alibaba','oci','oraclecloud','cloudflare','render',

  // --- DevOps / CI-CD / Infra ---
  'docker','kubernetes','k8s','helm','ansible','terraform','pulumi',
  'puppet','chef','vagrant','packer','consul','vault','nomad',
  'jenkins','gitlab','github','bitbucket','circleci','travisci','travis',
  'bamboo','argo','flux','tekton','spinnaker','drone','buildkite',
  'openshift','nexus','artifactory','harbor','sonarqube','prometheus',

  // --- Monitoring / Logging ---
  'grafana','kibana','elastic','elk','splunk','logstash','newrelic',
  'datadog','appdynamics','dynatrace','graylog','papertrail',

  // --- Testing ---
  'jest','mocha','chai','junit','pytest','cypress','playwright',
  'selenium','karma','enzyme','jasmine','testinglibrary','vitest',
  'robotframework','rspec','unittest','nunit','xunit','testng',

  // --- Tools / Version Control / Productivity ---
  'git','svn','mercurial','perforce','bazaar','jira','confluence',
  'slack','teams','discord','notion','trello','asana','monday',
  'postman','insomnia','swagger','openapi','stoplight',
  'figma','sketch','adobe','photoshop','illustrator','xd','canva',

  // --- Big Data / AI / ML ---
  'hadoop','mapreduce','spark','pyspark','hive','pig','kafka','flink','beam',
  'tensorflow','pytorch','scikitlearn','sklearn','keras','theano',
  'mxnet','pandas','numpy','matplotlib','seaborn','plotly','d3',
  'nltk','spacy','gensim','huggingface','transformers','llm','langchain',
  'openai','chatgpt','gpt','stable-diffusion','diffusers','opencv',
  'mlflow','airflow','prefect','luigi','ray','lightgbm','xgboost','catboost',

  // --- Mobile Development ---
  'android','ios','swiftui','flutter','dart','reactnative','xamarin',
  'kivy','ionic','phonegap','nativescript','objectivec','obj-c',

  // --- Enterprise / Business Tools ---
  'crm','erp','sap','sap-hana','salesforce','oracleapps','netsuite',
  'tableau','powerbi','looker','qlik','microstrategy',
  'excel','word','powerpoint','office365','sharepoint',
  'servicenow','zendesk','freshdesk','workday','peoplesoft',

  // --- Security / Networking ---
  'wireshark','nmap','metasploit','burpsuite','nessus','snort','suricata',
  'splunk','siem','ids','ips','firewall','vpn','zerotrust','okta','auth0',
  'keycloak','ldap','kerberos','saml','oauth','jwt',"sitecore",

  "authentication","ec2","authentication","s3","manager","hosting"
]);





async checkRepetition(
  text: string
): Promise<{ repeatedWords: Record<string, number>; synonyms: Record<string, string[]> }> {
  if (!text || !text.trim()) {
    return { repeatedWords: {}, synonyms: {} };
  }

  // Normalize text
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  // Ignore the first 50 words
  const wordsToCheck = words.slice(50);

  const wordCount: Record<string, number> = {};

  for (const word of wordsToCheck) {
    // skip stop words, skills, and numbers
    if (
      this.stopWords.has(word) ||
      this.skills.has(word) ||
      /^\d+$/.test(word) // ignore numbers
    ) {
      continue;
    }
    wordCount[word] = (wordCount[word] || 0) + 1;
  }

  const repeatedWords: Record<string, number> = {};
  const synonyms: Record<string, string[]> = {};

  for (const [word, count] of Object.entries(wordCount)) {
    if (count > 1) { // ignore single words
      repeatedWords[word] = count;
      synonyms[word] = await this.fetchSynonyms(word);
    }
  }

  return { repeatedWords, synonyms };
}

  private async fetchSynonyms(word: string): Promise<string[]> {
    try {
      const res = await axios.get(`https://api.datamuse.com/words?ml=${word}`);
      return res.data.slice(0, 5).map((w: any) => w.word); // top 5 synonyms
    } catch (e) {
      console.error(`Error fetching synonyms for ${word}:`, e.message);
      return [];
    }
  }
}
