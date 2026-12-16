--- 
title: repositories
hide_title: false
hide_table_of_contents: false
keywords:
  - repositories
  - artifactregistry
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the repositories resource in the google artifactregistry service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>repositories</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="repositories" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.artifactregistry.repositories" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of the repository, for example: `projects/p1/locations/us-central1/repositories/repo1`. For each location in a project, repository names must be unique.</td>
</tr>
<tr>
    <td><CopyableCode code="cleanupPolicies" /></td>
    <td><code>object</code></td>
    <td>Optional. Cleanup policies for this repository. Cleanup policies indicate when certain package versions can be automatically deleted. Map keys are policy IDs supplied by users during policy creation. They must unique within a repository and be under 128 characters in length.</td>
</tr>
<tr>
    <td><CopyableCode code="cleanupPolicyDryRun" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If true, the cleanup pipeline is prevented from deleting versions in this repository.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the repository was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The user-provided description of the repository.</td>
</tr>
<tr>
    <td><CopyableCode code="disallowUnspecifiedMode" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If this is true, an unspecified repo type will be treated as error rather than defaulting to standard.</td>
</tr>
<tr>
    <td><CopyableCode code="dockerConfig" /></td>
    <td><code>object</code></td>
    <td>Docker repository config contains repository level configuration for the repositories of docker type. (id: DockerRepositoryConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="format" /></td>
    <td><code>string</code></td>
    <td>Optional. The format of packages that are stored in the repository. (FORMAT_UNSPECIFIED, DOCKER, MAVEN, NPM, APT, YUM, GOOGET, PYTHON, KFP, GO, GENERIC, RUBY, CONDA)</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>The Cloud KMS resource name of the customer managed encryption key that's used to encrypt the contents of the Repository. Has the form: `projects/my-project/locations/my-region/keyRings/my-kr/cryptoKeys/my-key`. This value may not be changed after the Repository has been created.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels with user-defined metadata. This field may contain up to 64 entries. Label keys and values may be no longer than 63 characters. Label keys must begin with a lowercase letter and may only contain lowercase letters, numeric characters, underscores, and dashes.</td>
</tr>
<tr>
    <td><CopyableCode code="mavenConfig" /></td>
    <td><code>object</code></td>
    <td>Maven repository config contains repository level configuration for the repositories of maven type. (id: MavenRepositoryConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="mode" /></td>
    <td><code>string</code></td>
    <td>Optional. The mode of the repository. (MODE_UNSPECIFIED, STANDARD_REPOSITORY, VIRTUAL_REPOSITORY, REMOTE_REPOSITORY, AOSS_REPOSITORY, ASSURED_OSS_REPOSITORY)</td>
</tr>
<tr>
    <td><CopyableCode code="platformLogsConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for platform logs. (id: PlatformLogsConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="registryUri" /></td>
    <td><code>string</code></td>
    <td>Output only. The repository endpoint, for example: `us-docker.pkg.dev/my-proj/my-repo`.</td>
</tr>
<tr>
    <td><CopyableCode code="remoteRepositoryConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration specific for a Remote Repository. (id: RemoteRepositoryConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether or not this repository satisfies PZI.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether or not this repository satisfies PZS.</td>
</tr>
<tr>
    <td><CopyableCode code="sizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The size, in bytes, of all artifact storage in this repository. Repositories that are generally available or in public preview use this to calculate storage costs.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the repository was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="virtualRepositoryConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration specific for a Virtual Repository. (id: VirtualRepositoryConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="vulnerabilityScanningConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Config and state for vulnerability scanning of resources within this Repository. (id: VulnerabilityScanningConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of the repository, for example: `projects/p1/locations/us-central1/repositories/repo1`. For each location in a project, repository names must be unique.</td>
</tr>
<tr>
    <td><CopyableCode code="cleanupPolicies" /></td>
    <td><code>object</code></td>
    <td>Optional. Cleanup policies for this repository. Cleanup policies indicate when certain package versions can be automatically deleted. Map keys are policy IDs supplied by users during policy creation. They must unique within a repository and be under 128 characters in length.</td>
</tr>
<tr>
    <td><CopyableCode code="cleanupPolicyDryRun" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If true, the cleanup pipeline is prevented from deleting versions in this repository.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the repository was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The user-provided description of the repository.</td>
</tr>
<tr>
    <td><CopyableCode code="disallowUnspecifiedMode" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If this is true, an unspecified repo type will be treated as error rather than defaulting to standard.</td>
</tr>
<tr>
    <td><CopyableCode code="dockerConfig" /></td>
    <td><code>object</code></td>
    <td>Docker repository config contains repository level configuration for the repositories of docker type. (id: DockerRepositoryConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="format" /></td>
    <td><code>string</code></td>
    <td>Optional. The format of packages that are stored in the repository. (FORMAT_UNSPECIFIED, DOCKER, MAVEN, NPM, APT, YUM, GOOGET, PYTHON, KFP, GO, GENERIC, RUBY, CONDA)</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>The Cloud KMS resource name of the customer managed encryption key that's used to encrypt the contents of the Repository. Has the form: `projects/my-project/locations/my-region/keyRings/my-kr/cryptoKeys/my-key`. This value may not be changed after the Repository has been created.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels with user-defined metadata. This field may contain up to 64 entries. Label keys and values may be no longer than 63 characters. Label keys must begin with a lowercase letter and may only contain lowercase letters, numeric characters, underscores, and dashes.</td>
</tr>
<tr>
    <td><CopyableCode code="mavenConfig" /></td>
    <td><code>object</code></td>
    <td>Maven repository config contains repository level configuration for the repositories of maven type. (id: MavenRepositoryConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="mode" /></td>
    <td><code>string</code></td>
    <td>Optional. The mode of the repository. (MODE_UNSPECIFIED, STANDARD_REPOSITORY, VIRTUAL_REPOSITORY, REMOTE_REPOSITORY, AOSS_REPOSITORY, ASSURED_OSS_REPOSITORY)</td>
</tr>
<tr>
    <td><CopyableCode code="platformLogsConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for platform logs. (id: PlatformLogsConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="registryUri" /></td>
    <td><code>string</code></td>
    <td>Output only. The repository endpoint, for example: `us-docker.pkg.dev/my-proj/my-repo`.</td>
</tr>
<tr>
    <td><CopyableCode code="remoteRepositoryConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration specific for a Remote Repository. (id: RemoteRepositoryConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether or not this repository satisfies PZI.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether or not this repository satisfies PZS.</td>
</tr>
<tr>
    <td><CopyableCode code="sizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The size, in bytes, of all artifact storage in this repository. Repositories that are generally available or in public preview use this to calculate storage costs.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the repository was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="virtualRepositoryConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration specific for a Virtual Repository. (id: VirtualRepositoryConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="vulnerabilityScanningConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Config and state for vulnerability scanning of resources within this Repository. (id: VulnerabilityScanningConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a repository.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists repositories.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-repository_id"><code>repository_id</code></a></td>
    <td>Creates a repository. The returned Operation will finish once the repository has been created. Its response will be the created Repository.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a repository.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a repository and all of its contents. The returned Operation will finish once the repository has been deleted. It will not have any Operation metadata and will return a google.protobuf.Empty response.</td>
</tr>
<tr>
    <td><a href="#check_prewarmed_artifact"><CopyableCode code="check_prewarmed_artifact" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-repositoriesId"><code>repositoriesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Checks an artifact streaming.</td>
</tr>
<tr>
    <td><a href="#export_artifact"><CopyableCode code="export_artifact" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-repositoriesId"><code>repositoriesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Exports an artifact to a Cloud Storage bucket.</td>
</tr>
<tr>
    <td><a href="#prewarm_artifact"><CopyableCode code="prewarm_artifact" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-repositoriesId"><code>repositoriesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Prewarms an artifact for streaming.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-repositoriesId">
    <td><CopyableCode code="repositoriesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-repositories_id">
    <td><CopyableCode code="repositories_id" /></td>
    <td><code>string</code></td>
    <td> (wire: repositoriesId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-repository_id">
    <td><CopyableCode code="repository_id" /></td>
    <td><code>string</code></td>
    <td> (wire: repositoryId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets a repository.

```sql
SELECT
name,
cleanupPolicies,
cleanupPolicyDryRun,
createTime,
description,
disallowUnspecifiedMode,
dockerConfig,
format,
kmsKeyName,
labels,
mavenConfig,
mode,
platformLogsConfig,
registryUri,
remoteRepositoryConfig,
satisfiesPzi,
satisfiesPzs,
sizeBytes,
updateTime,
virtualRepositoryConfig,
vulnerabilityScanningConfig
FROM google.artifactregistry.repositories
WHERE locations_id = '{{ locations_id }}' -- required
AND repositories_id = '{{ repositories_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists repositories.

```sql
SELECT
name,
cleanupPolicies,
cleanupPolicyDryRun,
createTime,
description,
disallowUnspecifiedMode,
dockerConfig,
format,
kmsKeyName,
labels,
mavenConfig,
mode,
platformLogsConfig,
registryUri,
remoteRepositoryConfig,
satisfiesPzi,
satisfiesPzs,
sizeBytes,
updateTime,
virtualRepositoryConfig,
vulnerabilityScanningConfig
FROM google.artifactregistry.repositories
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a repository. The returned Operation will finish once the repository has been created. Its response will be the created Repository.

```sql
INSERT INTO google.artifactregistry.repositories (
data__cleanupPolicies,
data__cleanupPolicyDryRun,
data__description,
data__disallowUnspecifiedMode,
data__dockerConfig,
data__format,
data__kmsKeyName,
data__labels,
data__mavenConfig,
data__mode,
data__name,
data__platformLogsConfig,
data__remoteRepositoryConfig,
data__virtualRepositoryConfig,
data__vulnerabilityScanningConfig,
locations_id,
projectsId,
repository_id
)
SELECT 
'{{ cleanupPolicies }}',
{{ cleanupPolicyDryRun }},
'{{ description }}',
{{ disallowUnspecifiedMode }},
'{{ dockerConfig }}',
'{{ format }}',
'{{ kmsKeyName }}',
'{{ labels }}',
'{{ mavenConfig }}',
'{{ mode }}',
'{{ name }}',
'{{ platformLogsConfig }}',
'{{ remoteRepositoryConfig }}',
'{{ virtualRepositoryConfig }}',
'{{ vulnerabilityScanningConfig }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ repository_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: repositories
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the repositories resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the repositories resource.
    - name: cleanupPolicies
      value: "{{ cleanupPolicies }}"
      description: |
        Optional. Cleanup policies for this repository. Cleanup policies indicate when certain package versions can be automatically deleted. Map keys are policy IDs supplied by users during policy creation. They must unique within a repository and be under 128 characters in length.
    - name: cleanupPolicyDryRun
      value: {{ cleanupPolicyDryRun }}
      description: |
        Optional. If true, the cleanup pipeline is prevented from deleting versions in this repository.
    - name: description
      value: "{{ description }}"
      description: |
        The user-provided description of the repository.
    - name: disallowUnspecifiedMode
      value: {{ disallowUnspecifiedMode }}
      description: |
        Optional. If this is true, an unspecified repo type will be treated as error rather than defaulting to standard.
    - name: dockerConfig
      description: |
        Docker repository config contains repository level configuration for the repositories of docker type.
      value:
        immutableTags: {{ immutableTags }}
    - name: format
      value: "{{ format }}"
      description: |
        Optional. The format of packages that are stored in the repository.
      valid_values: ['FORMAT_UNSPECIFIED', 'DOCKER', 'MAVEN', 'NPM', 'APT', 'YUM', 'GOOGET', 'PYTHON', 'KFP', 'GO', 'GENERIC', 'RUBY', 'CONDA']
    - name: kmsKeyName
      value: "{{ kmsKeyName }}"
      description: |
        The Cloud KMS resource name of the customer managed encryption key that's used to encrypt the contents of the Repository. Has the form: \`projects/my-project/locations/my-region/keyRings/my-kr/cryptoKeys/my-key\`. This value may not be changed after the Repository has been created.
    - name: labels
      value: "{{ labels }}"
      description: |
        Labels with user-defined metadata. This field may contain up to 64 entries. Label keys and values may be no longer than 63 characters. Label keys must begin with a lowercase letter and may only contain lowercase letters, numeric characters, underscores, and dashes.
    - name: mavenConfig
      description: |
        Maven repository config contains repository level configuration for the repositories of maven type.
      value:
        allowSnapshotOverwrites: {{ allowSnapshotOverwrites }}
        versionPolicy: "{{ versionPolicy }}"
    - name: mode
      value: "{{ mode }}"
      description: |
        Optional. The mode of the repository.
      valid_values: ['MODE_UNSPECIFIED', 'STANDARD_REPOSITORY', 'VIRTUAL_REPOSITORY', 'REMOTE_REPOSITORY', 'AOSS_REPOSITORY', 'ASSURED_OSS_REPOSITORY']
    - name: name
      value: "{{ name }}"
      description: |
        The name of the repository, for example: \`projects/p1/locations/us-central1/repositories/repo1\`. For each location in a project, repository names must be unique.
    - name: platformLogsConfig
      description: |
        Optional. Configuration for platform logs.
      value:
        loggingState: "{{ loggingState }}"
        severityLevel: "{{ severityLevel }}"
    - name: remoteRepositoryConfig
      description: |
        Configuration specific for a Remote Repository.
      value:
        aptRepository:
          customRepository:
            uri: "{{ uri }}"
          publicRepository:
            repositoryBase: "{{ repositoryBase }}"
            repositoryPath: "{{ repositoryPath }}"
        commonRepository:
          uri: "{{ uri }}"
        description: "{{ description }}"
        disableUpstreamValidation: {{ disableUpstreamValidation }}
        dockerRepository:
          customRepository:
            uri: "{{ uri }}"
          publicRepository: "{{ publicRepository }}"
        mavenRepository:
          customRepository:
            uri: "{{ uri }}"
          publicRepository: "{{ publicRepository }}"
        noCache: "{{ noCache }}"
        npmRepository:
          customRepository:
            uri: "{{ uri }}"
          publicRepository: "{{ publicRepository }}"
        pythonRepository:
          customRepository:
            uri: "{{ uri }}"
          publicRepository: "{{ publicRepository }}"
        upstreamCredentials:
          usernamePasswordCredentials:
            passwordSecretVersion: "{{ passwordSecretVersion }}"
            username: "{{ username }}"
        yumRepository:
          customRepository:
            uri: "{{ uri }}"
          publicRepository:
            repositoryBase: "{{ repositoryBase }}"
            repositoryPath: "{{ repositoryPath }}"
    - name: virtualRepositoryConfig
      description: |
        Configuration specific for a Virtual Repository.
      value:
        upstreamPolicies:
          - id: "{{ id }}"
            priority: {{ priority }}
            repository: "{{ repository }}"
    - name: vulnerabilityScanningConfig
      description: |
        Optional. Config and state for vulnerability scanning of resources within this Repository.
      value:
        enablementConfig: "{{ enablementConfig }}"
        enablementState: "{{ enablementState }}"
        enablementStateReason: "{{ enablementStateReason }}"
        lastEnableTime: "{{ lastEnableTime }}"
    - name: repository_id
      value: "{{ repository_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates a repository.

```sql
UPDATE google.artifactregistry.repositories
SET 
data__cleanupPolicies = '{{ cleanupPolicies }}',
data__cleanupPolicyDryRun = {{ cleanupPolicyDryRun }},
data__description = '{{ description }}',
data__disallowUnspecifiedMode = {{ disallowUnspecifiedMode }},
data__dockerConfig = '{{ dockerConfig }}',
data__format = '{{ format }}',
data__kmsKeyName = '{{ kmsKeyName }}',
data__labels = '{{ labels }}',
data__mavenConfig = '{{ mavenConfig }}',
data__mode = '{{ mode }}',
data__name = '{{ name }}',
data__platformLogsConfig = '{{ platformLogsConfig }}',
data__remoteRepositoryConfig = '{{ remoteRepositoryConfig }}',
data__virtualRepositoryConfig = '{{ virtualRepositoryConfig }}',
data__vulnerabilityScanningConfig = '{{ vulnerabilityScanningConfig }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND repositories_id = '{{ repositories_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
cleanupPolicies,
cleanupPolicyDryRun,
createTime,
description,
disallowUnspecifiedMode,
dockerConfig,
format,
kmsKeyName,
labels,
mavenConfig,
mode,
platformLogsConfig,
registryUri,
remoteRepositoryConfig,
satisfiesPzi,
satisfiesPzs,
sizeBytes,
updateTime,
virtualRepositoryConfig,
vulnerabilityScanningConfig;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a repository and all of its contents. The returned Operation will finish once the repository has been deleted. It will not have any Operation metadata and will return a google.protobuf.Empty response.

```sql
DELETE FROM google.artifactregistry.repositories
WHERE locations_id = '{{ locations_id }}' --required
AND repositories_id = '{{ repositories_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="check_prewarmed_artifact"
    values={[
        { label: 'check_prewarmed_artifact', value: 'check_prewarmed_artifact' },
        { label: 'export_artifact', value: 'export_artifact' },
        { label: 'prewarm_artifact', value: 'prewarm_artifact' }
    ]}
>
<TabItem value="check_prewarmed_artifact">

Checks an artifact streaming.

```sql
EXEC google.artifactregistry.repositories.check_prewarmed_artifact 
@locationsId='{{ locationsId }}' --required, 
@repositoriesId='{{ repositoriesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"streamLocation": "{{ streamLocation }}", 
"tag": "{{ tag }}", 
"version": "{{ version }}"
}'
;
```
</TabItem>
<TabItem value="export_artifact">

Exports an artifact to a Cloud Storage bucket.

```sql
EXEC google.artifactregistry.repositories.export_artifact 
@locationsId='{{ locationsId }}' --required, 
@repositoriesId='{{ repositoriesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"gcsPath": "{{ gcsPath }}", 
"sourceTag": "{{ sourceTag }}", 
"sourceVersion": "{{ sourceVersion }}"
}'
;
```
</TabItem>
<TabItem value="prewarm_artifact">

Prewarms an artifact for streaming.

```sql
EXEC google.artifactregistry.repositories.prewarm_artifact 
@locationsId='{{ locationsId }}' --required, 
@repositoriesId='{{ repositoriesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"force": {{ force }}, 
"platform": "{{ platform }}", 
"retentionDays": "{{ retentionDays }}", 
"streamLocation": "{{ streamLocation }}", 
"tag": "{{ tag }}", 
"version": "{{ version }}"
}'
;
```
</TabItem>
</Tabs>
